const assert = require("node:assert/strict");
const fs = require("node:fs");
const { compileFunction } = require("node:vm");

const MAX_MAGNITUDE = 1_000_000;
const MIN_MAGNITUDE = 1e-9;
const MAX_RADIANS = 32 * Math.PI;
const parsers = new Map();

function boundedParser(angleSource) {
  if (parsers.has(angleSource)) return parsers.get(angleSource);
  const source = fs.readFileSync(angleSource, "utf8");
  const constant = "return { ...node, constant: evaluate(node, {}) };";
  assert.equal(source.split(constant).length, 2);
  const bounded = source.replace(constant, `{
    const value = evaluate(node, {});
    const magnitude = Math.abs(value);
    if (!Number.isFinite(value) || magnitude > ${MAX_MAGNITUDE} ||
        (magnitude !== 0 && magnitude < ${MIN_MAGNITUDE}))
      throw new AngleExpressionError("angle intermediate outside the pilot domain");
    return { ...node, constant: value };
  }`);
  const exported = {};
  compileFunction(bounded, ["exports"], { filename: angleSource })(exported);
  parsers.set(angleSource, exported.AngleExpression);
  return exported.AngleExpression;
}

function inSubmissionDomain(text, angleSource, qubits) {
  try {
    const submission = JSON.parse(text);
    if (Object.hasOwn(submission, "") || !Array.isArray(submission.operations))
      return false;

    return submission.operations.every((operation) => {
      if (Object.hasOwn(operation, "")) return false;
      for (const key of ["targets", "controls"]) {
        if (!Object.hasOwn(operation, key)) continue;
        if (
          !Array.isArray(operation[key]) ||
          !operation[key].every(
            (wire) => Number.isSafeInteger(wire) && wire >= 0 && wire < qubits
          )
        ) return false;
      }
      if (!Object.hasOwn(operation, "angle")) return true;
      const { angle } = operation;
      if (typeof angle !== "string") return false;
      const compact = angle.replace(/\s/gu, "");
      if ([...compact.matchAll(/\d+(?:\.\d+)?/gu)].some(([token]) => Number(token) > MAX_MAGNITUDE))
        return false;
      const AngleExpression = boundedParser(angleSource);
      const radians = new AngleExpression(compact).radians();
      return Number.isFinite(radians) && Math.abs(radians) <= MAX_RADIANS;
    });
  } catch {
    return false;
  }
}

module.exports = { inSubmissionDomain };
