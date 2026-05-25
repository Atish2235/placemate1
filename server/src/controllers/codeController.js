import { z } from "zod";
import { normalizeOutput } from "../lib/piston.js";
import { runCode } from "../lib/codeRunner.js";

const languageSchema = z.enum(["javascript", "python", "java", "cpp"]);

const executeSchema = z.object({
  language: languageSchema,
  sourceCode: z.string().min(1),
  stdin: z.string().optional(),
});

const runTestsSchema = z.object({
  language: languageSchema,
  sourceCode: z.string().min(1),
  testCases: z
    .array(
      z.object({
        input: z.string(),
        output: z.string(),
      }),
    )
    .min(1),
});

export async function executeCode(req, res, next) {
  try {
    const body = executeSchema.parse(req.body);
    const result = await runCode({
      language: body.language,
      sourceCode: body.sourceCode,
      stdin: body.stdin || "",
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function runTestCases(req, res, next) {
  try {
    const body = runTestsSchema.parse(req.body);
    const results = [];
    let passed = 0;

    for (let index = 0; index < body.testCases.length; index++) {
      const testCase = body.testCases[index];
      const run = await runCode({
        language: body.language,
        sourceCode: body.sourceCode,
        stdin: testCase.input,
      });

      const actual = normalizeOutput(run.stdout);
      const expected = normalizeOutput(testCase.output);
      const isPassed = actual === expected && !run.stderr?.trim();

      if (isPassed) passed++;

      results.push({
        index,
        input: testCase.input,
        expected,
        actual,
        stderr: run.stderr,
        exitCode: run.exitCode,
        passed: isPassed,
      });
    }

    res.json({
      passed,
      total: body.testCases.length,
      results,
    });
  } catch (err) {
    next(err);
  }
}
