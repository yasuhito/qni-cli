const assert = require("node:assert/strict");

function measureOperationBudget(submission, maxOperations) {
  assert(Number.isSafeInteger(maxOperations) && maxOperations > 0);
  if (submission === null) return null;
  // The frozen neutral converter emits exactly one command per operation,
  // including global phase, followed by a newline.
  const commands = submission === "" ? [] : submission.trimEnd().split("\n");
  assert(commands.every((command) => command.startsWith("qni add ")));
  const operations = commands.length;
  return { operations, maxOperations, compliant: operations <= maxOperations };
}

module.exports = { measureOperationBudget };
