const { createHash } = require("node:crypto");
const frozen = require("./qni_dev_split.json");
const SEED = "qni-dev-loop-split-20261123-v1";
function generate(taskIds) {
  if (taskIds.length !== 63 || new Set(taskIds).size !== 63)
    throw new Error("Expected 63 unique tasks");
  const families = {};
  for (const id of [...taskIds].sort())
    (families[id.split("/")[0]] ??= []).push(id);
  const key = (id) =>
    createHash("sha256")
      .update(SEED + "\n" + id)
      .digest("hex");
  const counts = Object.fromEntries(
    Object.entries(families).map(([f, ids]) => [
      f,
      Math.floor((ids.length * 2) / 3 + 0.5),
    ])
  );
  // If rounding misses 42, adjust alphabetically, adding to dev first when short.
  let delta = 42 - Object.values(counts).reduce((a, b) => a + b, 0);
  while (delta)
    for (const f of Object.keys(families)) {
      if (!delta) break;
      if (delta > 0 && counts[f] < families[f].length) {
        counts[f]++;
        delta--;
      } else if (delta < 0 && counts[f] > 0) {
        counts[f]--;
        delta++;
      }
    }
  const dev = [],
    test = [],
    perFamily = {};
  for (const [f, ids] of Object.entries(families)) {
    ids.sort((a, b) => key(a).localeCompare(key(b)) || a.localeCompare(b));
    dev.push(...ids.slice(0, counts[f]));
    test.push(...ids.slice(counts[f]));
    perFamily[f] = { dev: counts[f], test: ids.length - counts[f] };
  }
  return {
    seed: SEED,
    rule: "SHA256(seed + newline + taskId), family prefix, ascending key; round half up, adjust alphabetically toward 42 dev if needed.",
    note: "Run the test split only once, at the end, for the final candidate.",
    taskIds: [...taskIds].sort(),
    perFamily,
    dev,
    test,
  };
}
function loadSplit() {
  return structuredClone(frozen);
}
module.exports = {
  generate,
  loadSplit,
  devTasks: () => [...frozen.dev],
  testTasks: () => [...frozen.test],
};
