const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  { spawn } = require("node:child_process");
function descendants(pid) {
  let ids = [];
  try {
    ids = fs
      .readFileSync(`/proc/${pid}/task/${pid}/children`, "utf8")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(Number);
  } catch {}
  return ids.flatMap((id) => [id, ...descendants(id)]);
}
function running(pid) {
  try {
    return fs.readFileSync(`/proc/${pid}/stat`, "utf8").split(" ")[2] !== "Z";
  } catch {
    return false;
  }
}
test("outer SIGKILL kills the entire owned PID namespace including setsid grandchildren", async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-parent-death-")),
    guardFile = path.join(root, "guard"),
    other = spawn(process.execPath, ["-e", "setInterval(()=>{},1000)"], {
      stdio: "ignore",
    });
  let supervisor,
    owned = [];
  try {
    const inner = `const {spawn}=require('child_process');const child=spawn(process.execPath,['-e','setInterval(()=>{},1000)'],{detached:true,stdio:'ignore'});child.unref();console.log('ready');setInterval(()=>{},1000);`;
    const code = `const fs=require('fs');require(${JSON.stringify(path.resolve(__dirname, "qni_pilot_tool.js"))}).boundedProcess(process.execPath,['-e',${JSON.stringify(inner)}],{cwd:${JSON.stringify(root)},env:{PATH:'/usr/bin:/bin',HOME:${JSON.stringify(root)}},timeoutMs:1500,lifetime:{readOnly:[],writable:[${JSON.stringify(root)}]},onSpawn(c){fs.writeFileSync(${JSON.stringify(guardFile)},String(c.pid));},onChunk(stream,b){if(stream==='stdout')process.stdout.write(b);}});`;
    supervisor = spawn(process.execPath, ["-e", code], {
      stdio: ["ignore", "pipe", "pipe"],
    });
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("owned fixture readiness timeout")),
        5000
      );
      supervisor.stdout.on("data", (b) => {
        if (b.toString().includes("ready")) {
          clearTimeout(timer);
          resolve();
        }
      });
      supervisor.once("exit", () => {
        clearTimeout(timer);
        reject(new Error("owned fixture exited before readiness"));
      });
    });
    const guard = Number(fs.readFileSync(guardFile));
    owned = [guard, ...descendants(guard)];
    assert(owned.length >= 2);
    process.kill(supervisor.pid, "SIGKILL");
    await new Promise((r) => setTimeout(r, 200));
    assert(
      owned.every((pid) => !running(pid)),
      "owned processes survived outer SIGKILL"
    );
    assert(running(other.pid), "unrelated owned canary was killed");
  } finally {
    if (supervisor)
      try {
        process.kill(supervisor.pid, "SIGKILL");
      } catch {}
    for (const pid of owned)
      try {
        process.kill(pid, "SIGKILL");
      } catch {}
    try {
      process.kill(other.pid, "SIGKILL");
    } catch {}
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("OS deadline ends the owned tree while the JS supervisor is stopped", async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-watchdog-")),
    pidFile = path.join(root, "guard");
  let supervisor,
    owned = [];
  try {
    const code = `const fs=require('fs');require(${JSON.stringify(path.resolve(__dirname, "qni_pilot_tool.js"))}).boundedProcess(process.execPath,['-e',"console.log('ready');setInterval(()=>{},1000)"],{cwd:${JSON.stringify(root)},env:{PATH:'/usr/bin:/bin',HOME:${JSON.stringify(root)}},timeoutMs:10000,lifetime:{deadlineMs:1500,readOnly:[],writable:[${JSON.stringify(root)}]},onSpawn(c){fs.writeFileSync(${JSON.stringify(pidFile)},String(c.pid));},onChunk(s,b){if(s==='stdout')process.stdout.write(b);}});`;
    supervisor = spawn(process.execPath, ["-e", code], {
      stdio: ["ignore", "pipe", "pipe"],
    });
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("watchdog readiness timeout")),
        5000
      );
      supervisor.stdout.on("data", (b) => {
        if (b.toString().includes("ready")) {
          clearTimeout(timer);
          resolve();
        }
      });
      supervisor.once("exit", () => {
        clearTimeout(timer);
        reject(new Error("watchdog exited before readiness"));
      });
    });
    const guard = Number(fs.readFileSync(pidFile));
    owned = [guard, ...descendants(guard)];
    process.kill(supervisor.pid, "SIGSTOP");
    await new Promise((r) => setTimeout(r, 2300));
    assert(running(supervisor.pid), "supervisor should still be stopped");
    assert(
      owned.every((p) => !running(p)),
      "OS watchdog must not depend on a JS timer"
    );
  } finally {
    if (supervisor)
      try {
        process.kill(supervisor.pid, "SIGKILL");
      } catch {}
    for (const pid of owned)
      try {
        process.kill(pid, "SIGKILL");
      } catch {}
    fs.rmSync(root, { recursive: true, force: true });
  }
});
