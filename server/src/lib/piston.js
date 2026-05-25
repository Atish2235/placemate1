import { ApiError } from "../utils/ApiError.js";

const PISTON_URL = "https://emkc.org/api/v2/piston/execute";

export const PISTON_LANGUAGES = {
  javascript: { language: "javascript", version: "18.15.0" },
  python: { language: "python", version: "3.10.0" },
  java: { language: "java", version: "15.0.2" },
  cpp: { language: "c++", version: "10.2.0" },
};

export function normalizeOutput(value) {
  return String(value ?? "")
    .trim()
    .replace(/\r\n/g, "\n");
}

export async function executeOnPiston({ language, version, sourceCode, stdin = "" }) {
  const response = await fetch(PISTON_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language,
      version,
      files: [{ content: sourceCode }],
      stdin,
    }),
  });

  if (!response.ok) {
    throw new ApiError(502, "Code execution service is unavailable");
  }

  const data = await response.json();
  return {
    stdout: data.run?.stdout ?? "",
    stderr: data.run?.stderr ?? "",
    exitCode: data.run?.code ?? null,
  };
}
