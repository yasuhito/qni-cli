// Real built-in provider request capture, deliberately stopped before transport.
import fs from "node:fs";
import path from "node:path";
export default function (pi) {
  const fixture = JSON.parse(
    fs.readFileSync(".pi/native-fixture.json", "utf8")
  );
  if (fixture.validationOnly !== true) throw new Error("fixture only");
  const cell = JSON.parse(fs.readFileSync(".pi/pilot-cell.json", "utf8"));
  pi.on("before_provider_request", (event, ctx) => {
    const body = event.payload;
    fs.appendFileSync(
      path.join(cell.artifacts, "native-codex.jsonl"),
      JSON.stringify({
        model: body.model,
        effort: body.reasoning?.effort,
        tools: [
          ...(body.tools ?? []),
          ...(body.input ?? [])
            .filter((i) => i.type === "additional_tools")
            .flatMap((i) => i.tools ?? []),
        ].map((t) => t.name),
        additionalToolBatches: (body.input ?? []).filter(
          (i) => i.type === "additional_tools"
        ).length,
        transport: "real-built-in-provider-pretransport-abort",
      }) + "\n",
      { mode: 0o600 }
    );
    ctx.abort();
  });
}
