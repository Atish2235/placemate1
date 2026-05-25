import React, { useEffect, useMemo, useState } from "react";
import Editor from "@monaco-editor/react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "./ui/select";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  Play,
  RotateCcw,
  Code2,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { apiRequest } from "../lib/apiClient";
import {
  CODE_LANGUAGES,
  getBoilerplate,
  getEffectiveTestCases,
  getLanguageById,
} from "../lib/codeLanguages";

export function CodingWorkspace({
  test,
  currentQuestion,
  currentQuestionIndex,
  totalQuestions,
  answers,
  onCodeChange,
  languageByQuestion,
  onLanguageChange,
  flaggedQuestions,
  onToggleFlag,
  onGoToQuestion,
  timeLeft,
  formatTime,
  onSubmit,
  answeredCount,
}) {
  const { token } = useApp();
  const questionId = currentQuestion.id;

  const [activeLanguage, setActiveLanguage] = useState(
    () => languageByQuestion[questionId] || "python",
  );
  const [editorCode, setEditorCode] = useState(
    () => answers[questionId] || getBoilerplate(languageByQuestion[questionId] || "python"),
  );
  const [activeTab, setActiveTab] = useState("description");
  const [consoleTab, setConsoleTab] = useState("testcase");
  const [isRunning, setIsRunning] = useState(false);
  const [runResults, setRunResults] = useState(null);
  const [runError, setRunError] = useState("");
  const [codeByLanguage, setCodeByLanguage] = useState({});

  const language = getLanguageById(activeLanguage);
  const testCases = useMemo(
    () => getEffectiveTestCases(currentQuestion),
    [currentQuestion],
  );
  const sampleCases = testCases.slice(0, Math.min(2, testCases.length));
  const isFlagged = flaggedQuestions.has(questionId);
  const isLowTime = timeLeft < 5 * 60;

  useEffect(() => {
    const lang = languageByQuestion[questionId] || "python";
    const saved = answers[questionId]?.trim();
    setActiveLanguage(lang);
    setCodeByLanguage({});
    setRunResults(null);
    setRunError("");
    setConsoleTab("testcase");
    const initial = saved || getBoilerplate(lang);
    setEditorCode(initial);
    if (!saved) onCodeChange(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset when question changes
  }, [questionId]);

  const updateEditorCode = (value) => {
    setEditorCode(value);
    onCodeChange(value);
  };

  const handleReset = () => {
    const template = getBoilerplate(activeLanguage);
    setCodeByLanguage((prev) => ({ ...prev, [activeLanguage]: template }));
    updateEditorCode(template);
    setRunResults(null);
    setRunError("");
  };

  const handleLanguageChange = (newLanguageId) => {
    if (!newLanguageId || newLanguageId === activeLanguage) return;

    setCodeByLanguage((prev) => {
      const updated = { ...prev, [activeLanguage]: editorCode };
      const nextCode = updated[newLanguageId] ?? getBoilerplate(newLanguageId);
      setEditorCode(nextCode);
      onCodeChange(nextCode);
      return updated;
    });

    setActiveLanguage(newLanguageId);
    onLanguageChange(questionId, newLanguageId);
    setRunResults(null);
    setRunError("");
  };

  const handleRun = async () => {
    if (!editorCode.trim()) {
      setRunError("Write some code before running.");
      setConsoleTab("output");
      return;
    }

    if (!testCases.length) {
      setRunError("No test cases configured for this problem.");
      setConsoleTab("output");
      return;
    }

    setIsRunning(true);
    setRunError("");
    setConsoleTab("output");

    try {
      const data = await apiRequest("/api/code/run-tests", {
        method: "POST",
        token,
        body: {
          language: activeLanguage,
          sourceCode: editorCode,
          testCases,
        },
      });
      setRunResults(data);
    } catch (err) {
      setRunResults(null);
      setRunError(err.message || "Failed to run code");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-slate-950 text-slate-100">
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/95 px-4 py-3">
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-white">{test.title}</h1>
          <p className="text-xs text-slate-400">
            Question {currentQuestionIndex + 1} of {totalQuestions} · {answeredCount} attempted
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm ${
              isLowTime
                ? "border-rose-500/50 bg-rose-950/50 text-rose-300"
                : "border-slate-700 bg-slate-800 text-slate-200"
            }`}
          >
            <Clock className="h-4 w-4" />
            {formatTime(timeLeft)}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
            onClick={onToggleFlag}
          >
            <Flag className={`h-4 w-4 mr-1 ${isFlagged ? "fill-amber-400 text-amber-400" : ""}`} />
            {isFlagged ? "Flagged" : "Flag"}
          </Button>
          <Button
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-500 text-white"
            onClick={onSubmit}
          >
            Submit Test
          </Button>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        <PanelGroup direction="horizontal" className="h-full">
          <Panel defaultSize={42} minSize={28} className="min-h-0">
            <div className="flex h-full flex-col border-r border-slate-800 bg-slate-900">
              <div className="flex items-center gap-1 border-b border-slate-800 px-2 py-2">
                {["description", "testcase"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      activeTab === tab
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab === "testcase" ? "Test Cases" : "Description"}
                  </button>
                ))}
              </div>

              <ScrollArea className="flex-1">
                <div className="p-4 space-y-4">
                  {activeTab === "description" ? (
                    <>
                      <div className="flex flex-wrap gap-2">
                        <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                          <Code2 className="h-3 w-3 mr-1" />
                          Coding
                        </Badge>
                        {test.company && (
                          <Badge variant="outline" className="border-slate-600 text-slate-300">
                            {test.company}
                          </Badge>
                        )}
                      </div>
                      <div className="prose prose-invert max-w-none">
                        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
                          {currentQuestion.text}
                        </p>
                      </div>
                      {test.description && (
                        <p className="text-xs text-slate-500 border-t border-slate-800 pt-3">
                          {test.description}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="space-y-3">
                      {sampleCases.length === 0 ? (
                        <p className="text-sm text-slate-500">
                          No sample test cases. Use Run Code after writing your solution.
                        </p>
                      ) : (
                        sampleCases.map((tc, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg border border-slate-700 bg-slate-950/80 p-3 font-mono text-xs"
                          >
                            <p className="mb-2 font-semibold text-slate-400">Case {idx + 1}</p>
                            <p className="text-slate-300">
                              <span className="text-slate-500">Input:</span>{" "}
                              {tc.input || "(empty)"}
                            </p>
                            <p className="mt-1 text-slate-300">
                              <span className="text-slate-500">Output:</span>{" "}
                              {tc.output || "(empty)"}
                            </p>
                          </div>
                        ))
                      )}
                      {testCases.length > sampleCases.length && (
                        <p className="text-xs text-slate-500">
                          +{testCases.length - sampleCases.length} hidden test case(s) evaluated on
                          submit
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="border-t border-slate-800 p-3 flex justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentQuestionIndex === 0}
                  onClick={() => onGoToQuestion(currentQuestionIndex - 1)}
                  className="border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Prev
                </Button>
                {currentQuestionIndex < totalQuestions - 1 ? (
                  <Button
                    size="sm"
                    onClick={() => onGoToQuestion(currentQuestionIndex + 1)}
                    className="bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={onSubmit}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white"
                  >
                    Submit
                  </Button>
                )}
              </div>
            </div>
          </Panel>

          <PanelResizeHandle className="w-1.5 bg-slate-800 hover:bg-blue-500/60 transition-colors" />

          <Panel defaultSize={58} minSize={35} className="min-h-0">
            <PanelGroup direction="vertical" className="h-full">
              <Panel defaultSize={68} minSize={40} className="min-h-0">
                <div className="flex h-full flex-col bg-[#1e1e1e]">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2">
                    <Select value={activeLanguage} onValueChange={handleLanguageChange}>
                      <SelectTrigger className="h-8 w-[160px] border-slate-600 !bg-slate-800 !text-white text-xs shadow-sm hover:!bg-slate-700">
                        <span className="font-medium text-white">{language.label}</span>
                      </SelectTrigger>
                      <SelectContent className="z-[100] border-slate-300 bg-white text-slate-900 shadow-xl">
                        {CODE_LANGUAGES.map((lang) => (
                          <SelectItem
                            key={lang.id}
                            value={lang.id}
                            className="text-slate-900 hover:bg-slate-100 focus:bg-slate-100 data-[highlighted]:bg-slate-100"
                          >
                            {lang.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleReset}
                        className="h-8 border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5 mr-1" />
                        Reset
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleRun}
                        disabled={isRunning}
                        className="h-8 bg-emerald-600 hover:bg-emerald-500 text-white"
                      >
                        {isRunning ? (
                          <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                        ) : (
                          <Play className="h-3.5 w-3.5 mr-1" />
                        )}
                        Run Code
                      </Button>
                    </div>
                  </div>

                  <div className="min-h-0 flex-1">
                    <Editor
                      key={`${questionId}-${activeLanguage}`}
                      height="100%"
                      language={language.monaco}
                      theme="vs-dark"
                      value={editorCode}
                      onChange={(value) => updateEditorCode(value ?? "")}
                      options={{
                        fontSize: 14,
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        wordWrap: "on",
                        automaticLayout: true,
                        tabSize: 2,
                        padding: { top: 12 },
                      }}
                    />
                  </div>
                </div>
              </Panel>

              <PanelResizeHandle className="h-1.5 bg-slate-800 hover:bg-blue-500/60 transition-colors" />

              <Panel defaultSize={32} minSize={18} className="min-h-0">
                <div className="flex h-full flex-col border-t border-slate-800 bg-slate-900">
                  <div className="flex items-center gap-1 border-b border-slate-800 px-2 py-2">
                    {["testcase", "output"].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setConsoleTab(tab)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                          consoleTab === tab
                            ? "bg-slate-800 text-white"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {tab === "testcase" ? "Test Result" : "Console"}
                      </button>
                    ))}
                  </div>

                  <ScrollArea className="flex-1">
                    <div className="p-3 font-mono text-xs space-y-2">
                      {consoleTab === "testcase" ? (
                        !runResults && !runError ? (
                          <p className="text-slate-500">
                            Click <span className="text-emerald-400">Run Code</span> to execute
                            against test cases.
                          </p>
                        ) : runError ? (
                          <p className="text-rose-400">{runError}</p>
                        ) : (
                          <>
                            <p
                              className={`font-semibold ${
                                runResults.passed === runResults.total
                                  ? "text-emerald-400"
                                  : "text-amber-400"
                              }`}
                            >
                              {runResults.passed}/{runResults.total} test cases passed
                            </p>
                            {runResults.results?.map((result) => (
                              <div
                                key={result.index}
                                className={`rounded-lg border p-3 ${
                                  result.passed
                                    ? "border-emerald-500/40 bg-emerald-950/30"
                                    : "border-rose-500/40 bg-rose-950/30"
                                }`}
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  {result.passed ? (
                                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                  ) : (
                                    <XCircle className="h-4 w-4 text-rose-400" />
                                  )}
                                  <span className="font-semibold text-slate-200">
                                    Case {result.index + 1}
                                  </span>
                                </div>
                                <p className="text-slate-400">
                                  Input: {result.input || "(empty)"}
                                </p>
                                <p className="text-slate-400 mt-1">
                                  Expected: {result.expected || "(empty)"}
                                </p>
                                <p className="text-slate-300 mt-1">
                                  Your output: {result.actual || "(empty)"}
                                </p>
                                {result.stderr && (
                                  <p className="text-rose-400 mt-2 whitespace-pre-wrap">
                                    {result.stderr}
                                  </p>
                                )}
                              </div>
                            ))}
                          </>
                        )
                      ) : (
                        <p className="text-slate-500 whitespace-pre-wrap">
                          {runError ||
                            (runResults
                              ? `Execution finished. ${runResults.passed}/${runResults.total} passed.`
                              : "Console output appears here after you run your code.")}
                        </p>
                      )}
                    </div>
                  </ScrollArea>
                </div>
              </Panel>
            </PanelGroup>
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
}
