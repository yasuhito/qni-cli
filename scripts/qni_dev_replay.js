const fs = require("node:fs");
const path = require("node:path");
const { makeValidator } = require("./qni_dev_tool");
// Locate a JSON object's selected value without decoding ignored values or strings.
// Evidence may contain private text: only type and args.args are JSON-decoded.
function rawField(text, wanted) {
  let i = 0;
  const space = () => {
    while (/\s/.test(text[i] ?? "") && i < text.length) i++;
  };
  function stringEnd() {
    i++;
    while (i < text.length) {
      if (text[i] === "\\") i += 2;
      else if (text[i++] === '"') return;
    }
    throw new Error("Unterminated JSON string");
  }
  function skipValue() {
    space();
    if (text[i] === '"') {
      stringEnd();
      return;
    }
    if (text[i] === "{" || text[i] === "[") {
      const close = text[i++] === "{" ? "}" : "]";
      while (i < text.length) {
        space();
        if (text[i] === close) {
          i++;
          return;
        }
        if (text[i] === "," || text[i] === ":") {
          i++;
          continue;
        }
        skipValue();
      }
      throw new Error("Unterminated JSON container");
    }
    const start = i;
    while (i < text.length && !/[\s,}\]]/.test(text[i])) i++;
    if (i === start) throw new Error("Invalid JSON value");
  }
  space();
  if (text[i++] !== "{") return undefined;
  while (i < text.length) {
    space();
    if (text[i] === "}") return undefined;
    if (text[i] !== '"') throw new Error("Invalid JSON key");
    const start = i;
    stringEnd();
    // Decode property names, never ignored values.
    const key = JSON.parse(text.slice(start, i));
    space();
    if (text[i++] !== ":") throw new Error("Invalid JSON property");
    space();
    const valueStart = i;
    skipValue();
    if (key === wanted) return text.slice(valueStart, i);
    space();
    if (text[i] === ",") i++;
    else if (text[i] !== "}") throw new Error("Invalid JSON separator");
  }
  return undefined;
}
function* realArgs(root) {
  for (const name of fs.readdirSync(root).sort()) {
    if (!/^full-native-luna-remaining-v\d+-private$/.test(name)) continue;
    const cells = path.join(root, name, "cells");
    if (!fs.existsSync(cells)) continue;
    for (const cell of fs.readdirSync(cells).sort()) {
      const file = path.join(cells, cell, "events.jsonl");
      if (!fs.existsSync(file)) continue;
      for (const line of fs.readFileSync(file, "utf8").split("\n")) {
        if (!line.trim()) continue;
        const type = rawField(line, "type");
        if (type === undefined || JSON.parse(type) !== "tool_attempt") continue;
        const args = rawField(line, "args");
        const argv = args === undefined ? undefined : rawField(args, "args");
        yield argv === undefined ? undefined : JSON.parse(argv);
      }
    }
  }
}
function classify(validate, args) {
  try {
    validate(args);
    return { kind: "admit" };
  } catch (error) {
    return { kind: error.constructor.name, message: error.message };
  }
}
function replay(root) {
  const baseline = makeValidator("baseline"),
    variant = makeValidator("messages-v1");
  const counts = { baseline: {}, "messages-v1": {} };
  let inputs = 0,
    classChanged = 0;
  for (const args of realArgs(root)) {
    inputs++;
    const a = classify(baseline, args),
      b = classify(variant, args);
    if (a.kind !== b.kind) classChanged++;
    for (const [name, result] of [
      ["baseline", a],
      ["messages-v1", b],
    ]) {
      const key = result.message ?? result.kind;
      counts[name][key] = (counts[name][key] ?? 0) + 1;
    }
  }
  return { inputs, classChanged, counts };
}
if (require.main === module) {
  if (!process.env.QNI_DEV_EVIDENCE_ROOT)
    throw new Error("Set QNI_DEV_EVIDENCE_ROOT");
  console.log(
    JSON.stringify(replay(process.env.QNI_DEV_EVIDENCE_ROOT), null, 2)
  );
}
module.exports = { realArgs, classify, replay, rawField };
