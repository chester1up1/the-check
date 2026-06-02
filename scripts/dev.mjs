import { spawn } from "node:child_process";
import path from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const isWindows = process.platform === "win32";
const commandSuffix = isWindows ? ".CMD" : "";

const targets = {
  api: {
    cwd: path.join(root, "apps", "api"),
    command: path.join(root, "apps", "api", "node_modules", ".bin", `tsx${commandSuffix}`),
    args: ["watch", "src/main.ts"]
  },
  web: {
    cwd: path.join(root, "apps", "web"),
    command: path.join(root, "apps", "web", "node_modules", ".bin", `next${commandSuffix}`),
    args: ["dev", "--port", "3000"]
  }
};

const requestedTargets = process.argv.slice(2);
const targetNames = requestedTargets.length > 0 ? requestedTargets : Object.keys(targets);
const invalidTarget = targetNames.find((targetName) => !targets[targetName]);

if (invalidTarget) {
  console.error(`Unknown dev target "${invalidTarget}". Use: api, web, or no argument for both.`);
  process.exit(1);
}

const children = [];
let shuttingDown = false;

function createChildEnv(binDirectory) {
  const env = {};
  const currentPath = process.env.Path ?? process.env.PATH ?? "";

  for (const [key, value] of Object.entries(process.env)) {
    if (key.toLowerCase() !== "path") {
      env[key] = value;
    }
  }

  env.Path = `${binDirectory}${path.delimiter}${currentPath}`;
  env.FORCE_COLOR = "1";

  return env;
}

function pipeWithPrefix(stream, prefix, output) {
  const lines = createInterface({ input: stream });

  lines.on("line", (line) => {
    output.write(`[${prefix}] ${line}\n`);
  });
}

function stopAll(exitCode = 0) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  for (const child of children) {
    if (!child.killed) {
      child.kill();
    }
  }

  process.exit(exitCode);
}

for (const targetName of targetNames) {
  const target = targets[targetName];
  const child = spawn(target.command, target.args, {
    cwd: target.cwd,
    env: createChildEnv(path.dirname(target.command)),
    shell: isWindows,
    stdio: ["inherit", "pipe", "pipe"]
  });

  children.push(child);
  pipeWithPrefix(child.stdout, targetName, process.stdout);
  pipeWithPrefix(child.stderr, targetName, process.stderr);

  child.on("exit", (code, signal) => {
    if (shuttingDown) {
      return;
    }

    if (code === 0 || signal) {
      stopAll(0);
      return;
    }

    console.error(`[${targetName}] exited with code ${code}`);
    stopAll(code ?? 1);
  });
}

process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));
