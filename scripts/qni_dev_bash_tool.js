const pairedExtension = require("./qni_paired_extension");
const { PilotSafetyError } = require("./qni_pilot_tool");

const reject = () => {
  throw new PilotSafetyError(
    "Only one qni command without shell operators or expansion is allowed."
  );
};

// Parse only shell-style words. No shell, expansion, evaluation or subprocess
// participates in the translation to the existing qni argument array.
function parseBashCommand(command) {
  if (typeof command !== "string" || command.length > 4 * 40 * 4096 + 128)
    reject();
  const words = [];
  let quote = null;
  let word = "";
  let started = false;
  for (let i = 0; i < command.length; i++) {
    const char = command[i];
    if (quote === "'") {
      if (char === quote) quote = null;
      else word += char;
    } else if (char === "\\") {
      const next = command[++i];
      if (!next || /[\r\n]/.test(next)) reject();
      if (quote === '"' && !/["\\$`]/.test(next)) word += "\\";
      word += next;
      started = true;
    } else if (quote === '"') {
      if (char === quote) quote = null;
      else if (char === "$" || char === "`") reject();
      else word += char;
    } else if (char === "'" || char === '"') {
      quote = char;
      started = true;
    } else if (char === " " || char === "\t") {
      if (started) words.push(word);
      started = false;
      word = "";
    } else {
      if (/[|><;&$`(){}*?\[\]~#\r\n]/u.test(char)) reject();
      word += char;
      started = true;
    }
  }
  if (quote) reject();
  if (started) words.push(word);
  if (words.shift() !== "qni") reject();
  return words;
}

function argsForBash(params) {
  if (
    !params ||
    Object.keys(params).length !== 1 ||
    !Object.hasOwn(params, "command")
  )
    return ["bash"];
  try {
    return parseBashCommand(params?.command);
  } catch (error) {
    if (!(error instanceof PilotSafetyError)) throw error;
    // This canonical command is refused by the existing native safety policy.
    return ["bash"];
  }
}

function adaptController(controller) {
  const observe = controller.observeAssistant.bind(controller);
  controller.observeAssistant = (message) =>
    observe({
      ...message,
      content: (message.content ?? []).map((part) =>
        part.type !== "toolCall"
          ? part
          : part.name === "bash"
            ? {
                ...part,
                name: "qni",
                arguments: { args: argsForBash(part.arguments) },
              }
            : { ...part, name: "undeclared-tool" }
      ),
    });
}

function registerBashTool(pi, options) {
  let registeredExecution;
  pairedExtension(
    {
      registerTool(tool) {
        const execute = (id, params, signal) =>
          tool.execute(id, { args: argsForBash(params) }, signal);
        registeredExecution = execute;
        pi.registerTool({ ...tool, label: "bash", execute });
      },
    },
    options
  );
  return registeredExecution;
}

module.exports = { parseBashCommand, adaptController, registerBashTool };
