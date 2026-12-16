const fs = require("node:fs");
const path = require("node:path");
const copied = path.join(__dirname, "numeric-domain.cjs");
const { inSubmissionDomain: inNumericDomain } = require(
  fs.existsSync(copied)
    ? copied
    : "../qni-harder-tasks-pilot5/submission-domain.cjs"
);

function inSubmissionDomain(text, angleSource, qubits) {
  if (!inNumericDomain(text, angleSource, qubits)) return false;
  try {
    const { AngleExpression } = require(angleSource);
    return JSON.parse(text).operations.every((operation) => {
      if (!Object.hasOwn(operation, "angle")) return true;
      const submitted = new AngleExpression(operation.angle).parse();
      const converted = new AngleExpression(submitted.text).parse();
      // The neutral converter emits submitted.text, and qni add stores
      // converted.text. Simulation parses the stored symbol again.
      new AngleExpression(converted.text).parse();
      return true;
    });
  } catch {
    return false;
  }
}

module.exports = { inSubmissionDomain };
