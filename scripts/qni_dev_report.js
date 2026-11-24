// Paired comparison of development evaluation results and the acceptance verdict of
// docs/plans/qni-dev-loop.md. Reads structured result fields only.
const fs = require("node:fs"),
  path = require("node:path");
const DEV_ROOT = "/home/yasuhito/.local/share/qni-evidence/dev-loop-20261123";
const FORMAL =
  "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104";
const INFRA = new Set([
  "auth_error",
  "identity_error",
  "transport_error",
  "quota_error",
  "unexpected_recovery",
  "no_result",
]);
function choose(n, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
}
// Exact McNemar test on discordant pairs. b: only the reference is correct, c: only the
// candidate is correct. One-sided p is the chance of c or more candidate wins out of b + c
// discordant pairs when both are equally likely.
function mcnemar(b, c) {
  const n = b + c;
  if (!n) return { n, oneSided: 1, twoSided: 1 };
  const upper = (k) => {
    let s = 0;
    for (let i = k; i <= n; i++) s += choose(n, i);
    return s / 2 ** n;
  };
  const lower = (k) => {
    let s = 0;
    for (let i = 0; i <= k; i++) s += choose(n, i);
    return s / 2 ** n;
  };
  return {
    n,
    oneSided: upper(c),
    twoSided: Math.min(1, 2 * Math.min(upper(c), lower(c))),
  };
}
function loadVariant(variant, root = DEV_ROOT) {
  const cells = [];
  const vdir = path.join(root, variant);
  if (!fs.existsSync(vdir)) return cells;
  for (const rep of fs.readdirSync(vdir).filter((d) => /^rep\d+$/.test(d))) {
    const dir = path.join(vdir, rep, "cells");
    if (!fs.existsSync(dir)) continue;
    for (const c of fs.readdirSync(dir)) {
      const f = path.join(dir, c, "result.json");
      if (!fs.existsSync(f)) continue;
      const r = JSON.parse(fs.readFileSync(f, "utf8"));
      cells.push({
        arm: r.arm,
        effort: r.effort,
        taskId: r.taskId,
        rep: r.rep,
        kind: r.kind,
        answerKind: r.answerKind ?? r.kind,
        failure: r.failure,
        errors: r.counts?.ordinaryToolErrors ?? 0,
      });
    }
  }
  return cells;
}
const key = (c) => `${c.taskId}\n${c.effort}\n${c.rep}`;
const isInfra = (c) => INFRA.has(c.failure) || INFRA.has(c.kind);
// ref and cand are arrays of cells of one arm each; pairs share (task, effort, rep).
function compare(ref, cand) {
  const byKey = new Map(ref.map((c) => [key(c), c]));
  const pairs = [];
  let excluded = 0;
  for (const c of cand) {
    const r = byKey.get(key(c));
    if (!r) continue;
    if (isInfra(r) || isInfra(c)) {
      excluded++;
      continue;
    }
    pairs.push({ r, c });
  }
  const ok = (x) => x.answerKind === "correct";
  const kindOk = (x) => x.kind === "correct";
  let b = 0,
    c2 = 0;
  for (const { r, c } of pairs) {
    if (ok(r) && !ok(c)) b++;
    if (!ok(r) && ok(c)) c2++;
  }
  const n = pairs.length;
  const per = {};
  for (const e of [...new Set(pairs.map((p) => p.r.effort))]) {
    const ps = pairs.filter((p) => p.r.effort === e);
    per[e] = {
      n: ps.length,
      ref: ps.filter((p) => ok(p.r)).length,
      cand: ps.filter((p) => ok(p.c)).length,
      deltaPoints:
        (100 *
          (ps.filter((p) => ok(p.c)).length -
            ps.filter((p) => ok(p.r)).length)) /
        ps.length,
    };
  }
  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const test = mcnemar(b, c2);
  return {
    pairs: n,
    excluded,
    refCorrect: sum(pairs, (p) => ok(p.r)),
    candCorrect: sum(pairs, (p) => ok(p.c)),
    onlyRef: b,
    onlyCand: c2,
    pOneSided: test.oneSided,
    pTwoSided: test.twoSided,
    kindDelta: sum(pairs, (p) => kindOk(p.c)) - sum(pairs, (p) => kindOk(p.r)),
    errorsPerCellRef: n ? sum(pairs, (p) => p.r.errors) / n : 0,
    errorsPerCellCand: n ? sum(pairs, (p) => p.c.errors) / n : 0,
    perEffort: per,
  };
}
// The acceptance rule of docs/plans/qni-dev-loop.md.
function verdict(r, alpha = 0.05) {
  const reasons = [];
  if (!(r.pOneSided < alpha)) reasons.push("one-sided p is not below " + alpha);
  if (r.kindDelta < 0) reasons.push("compliant-correct count decreased");
  for (const [e, v] of Object.entries(r.perEffort))
    if (v.deltaPoints < -5)
      reasons.push(`effort ${e} worse by more than 5 points`);
  if (r.errorsPerCellCand > r.errorsPerCellRef)
    reasons.push("tool errors per cell increased");
  return { accept: reasons.length === 0, reasons };
}
function formalCells() {
  const cells = [];
  for (const v of ["v1", "v3", "v4", "v5", "v6", "v7", "v8"]) {
    const dir = path.join(
      FORMAL,
      `full-native-luna-remaining-${v}-private/cells`
    );
    if (!fs.existsSync(dir)) continue;
    for (const d of fs.readdirSync(dir).filter((x) => /^\d+$/.test(x))) {
      const cf = path.join(dir, d, "claim.json"),
        ff = path.join(dir, d, "finish.json");
      if (!fs.existsSync(cf) || !fs.existsSync(ff)) continue;
      const cell = JSON.parse(fs.readFileSync(cf, "utf8")).cell,
        fin = JSON.parse(fs.readFileSync(ff, "utf8"));
      cells.push({
        arm: cell.arm,
        effort: cell.effort,
        taskId: cell.taskId,
        rep: 0,
        kind: fin.kind,
        answerKind: fin.answerKind ?? fin.kind,
        failure: fin.failure ?? null,
        errors: 0,
      });
    }
  }
  return cells;
}
function rate(cells, filter) {
  const xs = cells.filter(filter);
  return {
    n: xs.length,
    correct: xs.filter((c) => c.answerKind === "correct").length,
  };
}
function print(label, r, v) {
  console.log(`== ${label}`);
  console.log(
    `pairs ${r.pairs} (excluded for infrastructure ${r.excluded}); answer-correct ref ${r.refCorrect} cand ${r.candCorrect}; only-ref ${r.onlyRef} only-cand ${r.onlyCand}`
  );
  console.log(
    `exact McNemar p one-sided ${r.pOneSided.toFixed(4)}, two-sided ${r.pTwoSided.toFixed(4)}; compliant-correct delta ${r.kindDelta}; tool errors per cell ref ${r.errorsPerCellRef.toFixed(2)} cand ${r.errorsPerCellCand.toFixed(2)}`
  );
  for (const [e, x] of Object.entries(r.perEffort))
    console.log(
      `  ${e}: n ${x.n} ref ${x.ref} cand ${x.cand} delta ${x.deltaPoints.toFixed(1)} points`
    );
  if (v)
    console.log(
      `verdict: ${v.accept ? "ACCEPT" : "REJECT"}${v.reasons.length ? " (" + v.reasons.join("; ") + ")" : ""}`
    );
}
function main(argv) {
  const get = (name) => {
    const i = argv.indexOf(name);
    return i < 0 ? null : argv[i + 1];
  };
  const root = get("--root") ?? DEV_ROOT;
  if (argv.includes("--root") && !get("--root"))
    throw new Error("--root <directory> required");
  const cand = get("--cand"),
    ref = get("--ref") ?? "baseline";
  if (argv.includes("--calibrate")) {
    const dev = loadVariant(ref, root),
      formal = formalCells();
    const tasks = new Set(dev.map((c) => c.taskId));
    for (const arm of ["qni-assisted", "no-tools"])
      for (const e of ["off", "low", "medium"]) {
        const d = rate(
            dev,
            (c) => c.arm === arm && c.effort === e && !isInfra(c)
          ),
          f = rate(
            formal,
            (c) => c.arm === arm && c.effort === e && tasks.has(c.taskId)
          );
        console.log(
          `${arm} ${e}: dev ${d.correct}/${d.n} (${((100 * d.correct) / (d.n || 1)).toFixed(1)}%) formal same tasks ${f.correct}/${f.n} (${((100 * f.correct) / (f.n || 1)).toFixed(1)}%)`
        );
      }
    return;
  }
  if (!cand) throw new Error("--cand <variant> required (or --calibrate)");
  const refCells = loadVariant(ref, root),
    candCells = loadVariant(cand, root);
  const q = (cs) => cs.filter((c) => c.arm === "qni-assisted");
  const r = compare(q(refCells), q(candCells));
  print(`${cand} vs ${ref} (qni-assisted, answer-correct)`, r, verdict(r));
  const nt = refCells.filter((c) => c.arm === "no-tools");
  if (nt.length)
    print(`${cand} qni-assisted vs no-tools`, compare(nt, q(candCells)), null);
}
if (require.main === module)
  try {
    main(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
module.exports = { mcnemar, compare, verdict, loadVariant, choose };
