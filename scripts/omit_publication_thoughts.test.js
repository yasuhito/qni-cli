const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  omitThoughts,
  verifyOnlyThoughts,
  MARKER,
} = require("./omit_publication_thoughts");
test("omits all nested thinking copies and streaming fragments but keeps structure and usage", () => {
  const source = {
    type: "message_update",
    assistantMessageEvent: {
      type: "thinking_delta",
      delta: "split personal fragment",
      contentIndex: 0,
    },
    message: {
      role: "assistant",
      content: [
        { type: "thinking", thinking: "private thought" },
        { type: "text", text: '{"operations":[]}' },
      ],
      usage: { output: 33, reasoning: 30 },
    },
    messages: [{ content: [{ type: "thinking", thinking: "same thought" }] }],
    timestamp: 123,
  };
  const { value, changes } = omitThoughts(source);
  assert.equal(changes.length, 3);
  assert.equal(value.assistantMessageEvent.delta, MARKER);
  assert.deepEqual(value.message.usage, source.message.usage);
  assert.deepEqual(value.message.content[1], source.message.content[1]);
  assert.equal(source.message.content[0].thinking, "private thought");
  assert.equal(verifyOnlyThoughts(source, value), 3);
});
test("thinking_end content is omitted without changing its event type", () => {
  const a = { type: "thinking_end", content: "entire thought", index: 2 };
  const b = omitThoughts(a).value;
  assert.equal(b.content, MARKER);
  assert.equal(b.type, a.type);
  assert.equal(b.index, 2);
});
test("ordinary text deltas, user text, and reasoning token fields are unchanged", () => {
  const a = {
    type: "text_delta",
    delta: "name in final answer",
    usage: { reasoning: 7 },
    content: [{ type: "text", text: "thinking name" }],
  };
  assert.deepEqual(omitThoughts(a), { value: a, changes: [] });
});
test("semantic verifier rejects final answer or usage mutations", () => {
  assert.throws(() =>
    verifyOnlyThoughts(
      { type: "text", text: "answer" },
      { type: "text", text: MARKER }
    )
  );
  assert.throws(() =>
    verifyOnlyThoughts({ usage: { reasoning: 7 } }, { usage: { reasoning: 0 } })
  );
  assert.throws(() => verifyOnlyThoughts({ a: 1 }, {}));
});
test("omission is idempotent and preserves unusual own JSON keys", () => {
  const a = JSON.parse(
    '{"__proto__":{"x":1},"type":"thinking","thinking":"secret"}'
  );
  const b = omitThoughts(a).value;
  assert.equal(Object.hasOwn(b, "__proto__"), true);
  assert.deepEqual(omitThoughts(b), { value: b, changes: [] });
});
