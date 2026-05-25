import { spawn } from "child_process";
import { writeFile, mkdtemp, rm } from "fs/promises";
import path from "path";
import os from "os";
import { executeOnPiston, PISTON_LANGUAGES } from "./piston.js";

const IS_WIN = process.platform === "win32";

function runProcess(command, args, { cwd, stdin = "", timeoutMs = 15000 } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, shell: IS_WIN });
    let stdout = "";
    let stderr = "";

    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`Execution timed out after ${timeoutMs / 1000}s`));
    }, timeoutMs);

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ stdout, stderr, exitCode: code });
    });

    if (stdin) {
      child.stdin.write(stdin);
    }
    child.stdin.end();
  });
}

async function runPython(dir, sourceCode, stdin) {
  const file = path.join(dir, "main.py");
  await writeFile(file, sourceCode, "utf8");
  const cmd = IS_WIN ? "python" : "python3";
  return runProcess(cmd, [file], { cwd: dir, stdin });
}

async function runJavaScript(dir, sourceCode, stdin) {
  const file = path.join(dir, "main.js");
  await writeFile(file, sourceCode, "utf8");
  return runProcess("node", [file], { cwd: dir, stdin });
}

async function runJava(dir, sourceCode, stdin) {
  const file = path.join(dir, "Main.java");
  await writeFile(file, sourceCode, "utf8");
  const compile = await runProcess("javac", [file], { cwd: dir });
  if (compile.exitCode !== 0) {
    return { stdout: compile.stdout, stderr: compile.stderr || "Java compilation failed", exitCode: compile.exitCode };
  }
  return runProcess(IS_WIN ? "java" : "java", ["Main"], { cwd: dir, stdin });
}

async function runCpp(dir, sourceCode, stdin) {
  const src = path.join(dir, "main.cpp");
  const out = path.join(dir, IS_WIN ? "main.exe" : "main");
  await writeFile(src, sourceCode, "utf8");

  const compile = await runProcess("g++", [src, "-O2", "-std=c++17", "-o", out], { cwd: dir });
  if (compile.exitCode !== 0) {
    return {
      stdout: compile.stdout,
      stderr: compile.stderr || "C++ compilation failed. Install g++ (MinGW) and add it to PATH.",
      exitCode: compile.exitCode,
    };
  }

  return runProcess(out, [], { cwd: dir, stdin });
}

const LOCAL_RUNNERS = {
  python: runPython,
  javascript: runJavaScript,
  java: runJava,
  cpp: runCpp,
};

export async function runCode({ language, sourceCode, stdin = "" }) {
  const localRunner = LOCAL_RUNNERS[language];
  if (localRunner) {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "placemate-code-"));
    try {
      return await localRunner(tmpDir, sourceCode, stdin);
    } catch (err) {
      if (err.code !== "ENOENT") {
        return {
          stdout: "",
          stderr: err.message || String(err),
          exitCode: 1,
        };
      }
    } finally {
      await rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    }
  }

  const piston = PISTON_LANGUAGES[language];
  if (!piston) {
    throw new Error(`Unsupported language: ${language}`);
  }

  try {
    return await executeOnPiston({
      language: piston.language,
      version: piston.version,
      sourceCode,
      stdin,
    });
  } catch (err) {
    const hint =
      language === "cpp"
        ? " Install g++ (MinGW-w64) on your machine and restart the server, or use Python/JavaScript."
        : " Install the language runtime locally or check server logs.";
    return {
      stdout: "",
      stderr: (err.message || "Remote execution failed") + hint,
      exitCode: 1,
    };
  }
}
