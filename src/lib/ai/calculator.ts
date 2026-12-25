// A small expression grammar. Only accept a complete arithmetic question.
export function calculate(question: string, en: boolean): string | undefined {
  const percent = question
    .trim()
    .match(
      /^(?:(?:berapa(?:kah)?|hitung(?:lah)?|what is|calculate)\s+)?(\d+(?:[.,]\d+)?)\s*(?:%|persen|percent)\s*(?:dari|of)\s+(-?\d+(?:[.,]\d+)?)[? ]*$/i,
    );
  if (percent) {
    const result = calculate(`${percent[1]} / 100 * ${percent[2]}`, en);
    if (result)
      return `${percent[1]}% ${en ? "of" : "dari"} ${percent[2]} = ${result}`;
  }
  const expression = question
    .toLowerCase()
    .replace(
      /^(?:(?:berapa(?:kah)?|hitung(?:lah)?|hasil(?:nya)?|dari|tolong|what is|calculate|please)\s+)+/,
      "",
    )
    .replace(/\s*(?:=|= ?berapa|[?])[\s?]*$/, "")
    .replace(/\b(kali|times|dikali|dikalikan)\b|[×x]/g, "*")
    .replace(/\b(dibagi|bagi|divided by)\b|÷/g, "/")
    .replace(/\b(tambah|ditambah|plus)\b/g, "+")
    .replace(/\b(dikurangi|kurang|minus)\b|−/g, "-")
    .trim();
  if (
    expression.length > 240 ||
    !/^[\d\s+*/().,-]+$/.test(expression) ||
    !/\d[\s)]*[-+*/]/.test(expression)
  )
    return;
  // Avoid guessing whether a comma is a thousands separator.
  if (expression.includes(",") && (en || expression.includes("."))) return;
  const tokens = expression
    .replaceAll(",", ".")
    .match(/(?:\d+(?:\.\d+)?|\.\d+)|\S/g)!;
  let pos = 0;
  function atom(): number {
    const token = tokens[pos++];
    if (token === "(") {
      const value = sum();
      if (tokens[pos++] !== ")") throw Error("syntax");
      return value;
    }
    if (token === "+" || token === "-")
      return (token === "-" ? -1 : 1) * atom();
    if (!token || !/^[\d.]+$/.test(token)) throw Error("syntax");
    return Number(token);
  }
  function product() {
    let value = atom();
    while (tokens[pos] === "*" || tokens[pos] === "/") {
      const op = tokens[pos++];
      const right = atom();
      if (op === "/" && right === 0) throw Error("zero");
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }
  function sum() {
    let value = product();
    while (tokens[pos] === "+" || tokens[pos] === "-") {
      const op = tokens[pos++];
      const right = product();
      value += op === "+" ? right : -right;
    }
    return value;
  }
  try {
    const result = sum();
    if (
      pos !== tokens.length ||
      !Number.isFinite(result) ||
      Math.abs(result) > Number.MAX_SAFE_INTEGER
    )
      return;
    const value = Number.isInteger(result)
      ? String(result)
      : Number(result.toPrecision(15)).toString();
    const label = expression.replaceAll("*", "×").replaceAll("/", "÷");
    return label + " = **" + (en ? value : value.replace(".", ",")) + "**";
  } catch (error) {
    if (error instanceof Error && error.message === "zero")
      return en
        ? "Division by zero is undefined."
        : "Pembagian dengan nol tidak terdefinisi.";
  }
}
