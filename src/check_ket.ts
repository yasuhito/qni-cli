import { Complex } from "./complex";

export class KetCoefficientError extends Error {}

const MAX_NODES = 256;
const MAX_DEPTH = 64;
const TOKEN = /(?:\d+(?:\.\d*)?|\.\d+)|sqrt|exp|pi|[i√()+*/,-]/uy;
type Term = { readonly value: Complex; readonly depth: number };

export function normalizeKet(source: string): string {
  return source
    .replace(/[０-９＋－＊／（）．，｜＞ｉ]/gu, (c) => c.normalize("NFKC"))
    .replace(/[⟩〉❯]/gu, ">")
    .replace(/−/gu, "-")
    .replace(/×/gu, "*")
    .replace(/÷/gu, "/")
    .replace(/π/gu, "pi")
    .replace(/[\u00a0\u3000]/gu, " ");
}

function invalid(): never {
  throw new KetCoefficientError("Invalid coefficient.");
}

export function parseKetCoefficient(source: string): Complex {
  if (!source || source === "+") return new Complex(1);
  if (source === "-") return new Complex(-1);
  const parser = new CoefficientParser(source);
  return parser.parse();
}

class CoefficientParser {
  private readonly tokens: string[] = [];
  private position = 0;
  private nodes = 0;

  constructor(source: string) {
    // Spaces separate lexemes. In particular, '1 2' is not the number 12.
    const token = new RegExp(TOKEN.source, TOKEN.flags);
    while (token.lastIndex < source.length) {
      const whitespace = /^ +/u.exec(source.slice(token.lastIndex));
      if (whitespace) {
        token.lastIndex += whitespace[0].length;
        continue;
      }
      const part = token.exec(source)?.[0];
      if (!part || this.tokens.length >= 3 * MAX_NODES) invalid();
      this.tokens.push(part);
    }
  }

  parse(): Complex {
    const value = this.sum(0).value;
    if (this.peek() !== undefined) invalid();
    return value;
  }

  private peek(): string | undefined {
    return this.tokens[this.position];
  }

  private take(token: string): boolean {
    if (this.peek() !== token) return false;
    this.position++;
    return true;
  }

  private require(token: string): void {
    if (!this.take(token)) invalid();
  }

  private term(value: Complex, ...children: Term[]): Term {
    const depth = 1 + Math.max(0, ...children.map((x) => x.depth));
    if (
      ++this.nodes > MAX_NODES ||
      depth > MAX_DEPTH ||
      !Number.isFinite(value.real) ||
      !Number.isFinite(value.imaginary)
    )
      invalid();
    return { value, depth };
  }

  private sum(depth: number): Term {
    let left = this.product(depth);
    while (this.peek() === "+" || this.peek() === "-") {
      const subtract = this.tokens[this.position++] === "-";
      const right = this.product(depth);
      const value = subtract
        ? left.value.subtract(right.value)
        : left.value.add(right.value);
      left = this.term(value, left, right);
    }
    return left;
  }

  private product(depth: number): Term {
    let left = this.unary(depth);
    while (this.peek() === "*" || this.peek() === "/" || this.peek() === "i") {
      const operator = this.tokens[this.position];
      if (operator !== "i") this.position++;
      const right = operator === "i" ? this.primary(depth) : this.unary(depth);
      if (operator === "/") {
        const divisor = right.value.absSquared();
        if (divisor === 0 || !Number.isFinite(divisor)) invalid();
        left = this.term(
          left.value.multiply(right.value.conjugate()).multiply(1 / divisor),
          left,
          right
        );
      } else left = this.term(left.value.multiply(right.value), left, right);
    }
    return left;
  }

  private unary(depth: number): Term {
    if (depth >= MAX_DEPTH) invalid();
    if (this.take("+") || this.take("-")) {
      const sign = this.tokens[this.position - 1] === "-" ? -1 : 1;
      const value = this.unary(depth + 1);
      return this.term(value.value.multiply(sign), value);
    }
    if (this.take("√")) {
      const value = this.unary(depth + 1);
      return this.root(value);
    }
    return this.primary(depth);
  }

  private root(x: Term): Term {
    if (x.value.imaginary !== 0 || x.value.real < 0) invalid();
    return this.term(new Complex(Math.sqrt(x.value.real)), x);
  }

  private primary(depth: number): Term {
    if (depth >= MAX_DEPTH) invalid();
    const token = this.tokens[this.position++];
    if (token === "(") {
      const first = this.sum(depth + 1);
      if (!this.take(",")) {
        this.require(")");
        return first;
      }
      const second = this.sum(depth + 1);
      this.require(")");
      if (first.value.imaginary !== 0 || second.value.imaginary !== 0)
        invalid();
      return this.term(
        new Complex(first.value.real, second.value.real),
        first,
        second
      );
    }
    if (token === "sqrt" || token === "exp") {
      this.require("(");
      const x = this.sum(depth + 1);
      this.require(")");
      if (token === "sqrt") return this.root(x);
      if (x.value.real !== 0) invalid();
      return this.term(
        new Complex(Math.cos(x.value.imaginary), Math.sin(x.value.imaginary)),
        x
      );
    }
    if (token === "i") return this.term(new Complex(0, 1));
    if (token === "pi") return this.term(new Complex(Math.PI));
    if (token && /^[0-9.]/u.test(token))
      return this.term(new Complex(Number(token)));
    return invalid();
  }
}
