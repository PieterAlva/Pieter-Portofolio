export const modes = ["auto", "portfolio", "general"] as const;
export type Mode = (typeof modes)[number];
export type Language = "id" | "en";
export type Message = { role: "user" | "assistant"; content: string };
export type ChatInput = { mode: Mode; lang: Language; messages: Message[] };
export const maxPrompt = 3000;
export const maxAnswer = 16000;
export const maxBytes = 48 * 1024;
const maxContext = 10000;
const turns = 9;

// Catch common accidental pastes before a message enters history or the API.
export function containsCredential(text: string) {
  return /\b(?:sk-[\w-]{18,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|Bearer\s+[\w.-]{16,}|(?:\w*api_key|\w*secret|password|upstash_redis_rest_token)\s*[:=]\s*["']?[\w.-]{10,})|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/i.test(
    text,
  );
}

// Send only complete recent pairs and the latest question.
export function recent(messages: Message[]): Message[] {
  const latest = messages.at(-1);
  if (!latest) return [];
  const result = [latest];
  let size = latest.content.length;
  for (let i = messages.length - 3; i >= 0 && result.length < turns; i -= 2) {
    const user = messages[i],
      answer = messages[i + 1];
    if (user.role !== "user" || answer.role !== "assistant" || !answer.content)
      break;
    size += user.content.length + answer.content.length;
    if (size > maxContext) break;
    result.unshift(user, answer);
  }
  return result;
}

export function validInput(value: unknown): value is ChatInput {
  if (!value || typeof value !== "object") return false;
  const { mode, lang, messages } = value as ChatInput;
  if (
    !modes.includes(mode) ||
    !["id", "en"].includes(lang) ||
    !Array.isArray(messages) ||
    messages.length > turns ||
    !(messages.length % 2)
  )
    return false;
  let size = 0;
  return messages.every((m, i) => {
    if (
      !m ||
      m.role !== (i % 2 ? "assistant" : "user") ||
      typeof m.content !== "string" ||
      !m.content.trim() ||
      m.content.length > (i % 2 ? maxAnswer : maxPrompt) ||
      (i % 2 === 0 && containsCredential(m.content))
    )
      return false;
    size += m.content.length;
    return size <= maxContext;
  });
}

export type Expertise = Record<
  Language,
  { skills: string[]; certificates: string[] }
>;
export type AgentSettings = {
  enabled: boolean;
  selfHosted: boolean;
  expertise: Expertise;
};
