"use client";
import { useSyncExternalStore } from "react";
import {
  modes,
  containsCredential,
  recent,
  maxAnswer,
  maxPrompt,
  type Mode,
  type AgentSettings,
  type ChatInput,
} from "@/lib/ai/chat";
import { modeHistory, routeChat, type Source } from "@/lib/ai/router";
import { readAnswer, silence } from "../audio/session";

export const errors = {
  disabled: [
    "AI umum sedang tidak tersedia. Coba lagi nanti.",
    "General AI is currently unavailable. Please try again later.",
  ],
  provider: [
    "Jawaban AI terputus atau penyedia tidak tersedia.",
    "The response was interrupted or the provider is unavailable.",
  ],
  timeout: ["Waktu tunggu AI habis.", "The AI request timed out."],
  rate: [
    "Batas permintaan tercapai. Coba lagi nanti.",
    "Request limit reached. Please try again later.",
  ],
  limit: [
    "Jawaban mencapai batas panjang. Coba pertanyaan yang lebih spesifik.",
    "Response length limit reached. Try a more specific question.",
  ],
  stopped: ["Jawaban dihentikan.", "Response stopped."],
  unavailable: [
    "Layanan AI belum siap. Coba lagi nanti.",
    "AI is unavailable. Please try again later.",
  ],
  invalid: [
    "Pesan ditolak. Coba perpendek atau ubah pertanyaan.",
    "Message rejected. Try shortening or editing the question.",
  ],
};
export type Turn = {
  voice?: string;
  q: string;
  a: string;
  actions: string[];
  local?: boolean; // Retain labels for conversations saved before per-turn routing.
  mode?: Mode;
  source?: Source;
  error?: keyof typeof errors;
};
type Conversation = {
  id: string;
  title: string;
  updated: number;
  turns: Turn[];
};
type State = {
  chats: Conversation[];
  active: string;
  mode: Mode;
  busy: boolean;
  draft: string;
  unsaved: boolean;
};
const initial: State = {
  chats: [],
  active: "",
  mode: "auto",
  busy: false,
  draft: "",
  unsaved: false,
};
const key = "pieter_ai_v1";
const maxChats = 20,
  maxTurns = 30;
let state = initial;
let controller: AbortController | undefined;
const listeners = new Set<() => void>();

function restore(): State {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return initial;
    const { chats, active, mode } = JSON.parse(raw);
    const valid = chats
      .slice(0, maxChats)
      .filter(
        (c: Conversation) =>
          typeof c.id === "string" &&
          typeof c.title === "string" &&
          c.title.length <= 80 &&
          Number.isFinite(c.updated) &&
          Array.isArray(c.turns) &&
          c.turns.length <= maxTurns &&
          c.turns.every(
            (t) =>
              t.voice === undefined &&
              typeof t.q === "string" &&
              t.q.length <= maxPrompt &&
              typeof t.a === "string" &&
              t.a.length <= maxAnswer &&
              Array.isArray(t.actions) &&
              t.actions.length <= 8 &&
              t.actions.every((a) => typeof a === "string") &&
              (!t.error || Object.hasOwn(errors, t.error)),
          ),
      );
    return {
      ...initial,
      chats: valid,
      active: valid.some((c: Conversation) => c.id === active) ? active : "",
      mode: modes.includes(mode) ? mode : "auto",
    };
  } catch {
    return { ...initial, unsaved: true };
  }
}

function update(changes: Partial<State>, persist = true) {
  const previous = state.chats;
  state = { ...state, ...changes };
  if (persist) {
    const { chats, active, mode } = state;
    try {
      // Limit the combined archive as well as individual conversations.
      let archive = chats;
      const serialize = () =>
        JSON.stringify({ chats: archive, active, mode }, (key, v) =>
          key === "voice" ? undefined : v,
        );
      let data = serialize();
      while (data.length > 1500000 && archive.length > 1) {
        const oldest = archive.findLast((c) => c.id !== active);
        archive = archive.filter((c) => c !== oldest);
        data = serialize();
      }
      if (!chats.length && mode === "auto") localStorage.removeItem(key);
      else localStorage.setItem(key, data);
      state = { ...state, chats: archive, unsaved: false };
    } catch {
      state = { ...state, unsaved: true };
    }
  }
  if (persist && previous !== state.chats) {
    const kept = new Set(
      state.chats.flatMap((c) => c.turns.map((t) => t.voice)),
    );
    for (const chat of previous)
      for (const turn of chat.turns)
        if (turn.voice && !kept.has(turn.voice))
          URL.revokeObjectURL(turn.voice);
  }
  listeners.forEach((fn) => fn());
}
function subscribe(fn: () => void) {
  if (state === initial) state = restore();
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useChat() {
  const value = useSyncExternalStore(
    subscribe,
    () => state,
    () => initial,
  );
  return { ...value, current: value.chats.find((c) => c.id === value.active) };
}
export function draft(text: string) {
  update({ draft: text.slice(0, maxPrompt) }, false);
}
export function switchMode(mode: Mode) {
  if (!state.busy) update({ mode });
}
export function choose(id = "") {
  silence();
  if (!state.busy) update({ active: id, draft: "" });
}
export function rename(id: string, title: string) {
  if (title.trim() && !state.busy && !containsCredential(title))
    update({
      chats: state.chats.map((c) =>
        c.id === id ? { ...c, title: title.trim().slice(0, 80) } : c,
      ),
    });
}
export function remove(id?: string) {
  if (state.busy) return;
  silence();
  const chats = id ? state.chats.filter((c) => c.id !== id) : [];
  update({
    chats,
    ...(!id || id === state.active ? { active: "", draft: "" } : {}),
  });
}
export function stop() {
  controller?.abort();
}

async function stream(
  input: ChatInput,
  signal: AbortSignal,
  append: (s: string) => void,
): Promise<Turn["error"]> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal,
  });
  if (response.status === 429) return "rate";
  if (response.status === 503) return "unavailable";
  if (response.status === 504) return "timeout";
  if (response.status === 400 || response.status === 413) return "invalid";
  if (!response.ok || !response.body) return "provider";
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return "provider";
      buffer += value;
      const lines = buffer.split("\n");
      buffer = lines.pop()!;
      for (const line of lines) {
        const frame = JSON.parse(line);
        if (frame.done) return;
        if (frame.error)
          return frame.error === "timeout" || frame.error === "limit"
            ? frame.error
            : "provider";
        if (typeof frame.delta === "string") append(frame.delta);
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

export function askByVoice(q: string, en: boolean, settings: AgentSettings) {
  if (state === initial) state = restore();
  if (
    state.busy ||
    state.draft ||
    containsCredential(q) ||
    q.length > maxPrompt ||
    (!settings.enabled && state.mode === "general")
  )
    return false;
  void send(q, en, settings, false, undefined, true);
  return true;
}
export async function send(
  question: string,
  en: boolean,
  settings: AgentSettings,
  retry = false,
  voice?: string,
  speak = false,
) {
  const q = question.trim();
  if (!q || q.length > maxPrompt || state.busy || containsCredential(q)) return;
  silence();
  const current = state.chats.find((c) => c.id === state.active);
  const previous = (current?.turns || [])
    .slice(0, retry ? -1 : undefined)
    .slice(1 - maxTurns);
  const chat = {
    id: current?.id || crypto.randomUUID?.() || Date.now().toString(36),
    title: current?.title || q.slice(0, 55),
    updated: Date.now(),
  };
  const input: ChatInput = {
    lang: en ? "en" : "id",
    mode: state.mode,
    messages: recent([
      ...modeHistory(previous, state.mode),
      { role: "user", content: q },
    ]),
  };
  const plan = routeChat(input, settings.expertise);
  const match = plan.portfolio;
  const turn: Turn = {
    voice: retry ? current?.turns.at(-1)?.voice : voice,
    q,
    a: "",
    actions: match?.actions || [],
    mode: state.mode,
  };
  function render(busy: boolean) {
    const chats = [
      { ...chat, turns: [...previous, { ...turn }] },
      ...state.chats.filter((c) => c.id !== chat.id),
    ].slice(0, maxChats);
    update({ chats, active: chat.id, busy }, !busy);
    if (!busy && speak && turn.a && !turn.error)
      readAnswer(turn.a, chat.id + "-" + previous.length, en);
  }
  if (!retry) draft("");
  if (plan.direct || (!settings.enabled && !plan.serverCheck)) {
    if (plan.direct) {
      turn.a = plan.direct.text;
      turn.source = plan.direct.source;
    } else if (match) {
      turn.a = match.text;
      turn.source = "portfolio";
    } else turn.error = "disabled";
    render(false);
    return;
  }
  controller = new AbortController();
  const signal = AbortSignal.any([
    controller.signal,
    AbortSignal.timeout(settings.selfHosted ? 120000 : 55000),
  ]);
  render(true);
  let frame = 0;
  try {
    turn.error = await stream(plan.input, signal, (delta) => {
      turn.a += delta;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          render(true);
        });
    });
  } catch {
    turn.error = controller.signal.aborted
      ? "stopped"
      : signal.aborted
        ? "timeout"
        : "provider";
  } finally {
    cancelAnimationFrame(frame);
    // Preserve verified links and answers if a configured provider is unreachable.
    if (
      match &&
      !turn.a &&
      turn.error &&
      ["unavailable", "provider", "rate", "timeout"].includes(turn.error)
    ) {
      turn.source = "portfolio";
      turn.a = match.text;
      turn.error = undefined;
    }
    if (containsCredential(turn.a)) {
      turn.a = "";
      turn.error = "invalid";
    }
    controller = undefined;
    render(false);
  }
}
