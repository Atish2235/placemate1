import React from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import { 
  Plus, 
  Trash2, 
  FileText, 
  Clock, 
  HelpCircle,
  Zap,
  Code2,
  Brain,
  Copy,
} from "lucide-react";
import { TabsContent } from "../ui/tabs";

export default function TestManagement({
  filteredTests,
  isTestDialogOpen,
  setIsTestDialogOpen,
  testForm,
  setTestForm,
  questions,
  addQuestion,
  updateQuestion,
  removeQuestion,
  handleCreateTest,
  deleteTest,
}) {
  const testTypeIcons = {
    aptitude: <Brain className="h-4 w-4" />,
    technical: <Code2 className="h-4 w-4" />,
    coding: <Zap className="h-4 w-4" />,
  };

  return (
    <TabsContent value="tests" className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              Manage Tests
            </h2>
          </div>
          <p className="text-sm text-slate-600 ml-11">
            Create, review, and manage placement assessments
          </p>
        </div>

        <Dialog
          open={isTestDialogOpen}
          onOpenChange={setIsTestDialogOpen}
        >
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300">
              <Plus className="h-4 w-4" />
              Create New Test
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader className="border-b border-slate-200/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                  <Plus className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <DialogTitle className="text-2xl">Create New Test</DialogTitle>
                  <DialogDescription className="mt-1">
                    Design a comprehensive assessment for your recruitment process
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto pr-4 space-y-6 py-4">
              {/* Section 1: Basic Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-1 w-1 rounded-full bg-gradient-to-r from-blue-600 to-blue-700"></div>
                  <Label className="text-lg font-bold text-slate-900">Basic Information</Label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-900">Test Title *</Label>
                    <Input
                      value={testForm.title}
                      onChange={(e) =>
                        setTestForm((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      placeholder="e.g., Senior Java Developer Assessment"
                      className="premium-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-900">Company Name *</Label>
                    <Input
                      value={testForm.company}
                      onChange={(e) =>
                        setTestForm((prev) => ({
                          ...prev,
                          company: e.target.value,
                        }))
                      }
                      placeholder="e.g., TechCorp Solutions"
                      className="premium-input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-900">Description</Label>
                  <Textarea
                    value={testForm.description}
                    onChange={(e) =>
                      setTestForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Describe the test objectives, skills evaluated, and target audience..."
                    className="premium-textarea"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-900">Assessment Type *</Label>
                    <Select
                      value={testForm.type}
                      onValueChange={(value) =>
                        setTestForm((prev) => ({
                          ...prev,
                          type: value,
                        }))
                      }
                    >
                      <SelectTrigger className="premium-select">
                        <SelectValue placeholder="Select assessment type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aptitude">
                          <div className="flex items-center gap-2">
                            <Brain className="h-4 w-4" />
                            Aptitude Test
                          </div>
                        </SelectItem>
                        <SelectItem value="technical">
                          <div className="flex items-center gap-2">
                            <Code2 className="h-4 w-4" />
                            Technical Test
                          </div>
                        </SelectItem>
                        <SelectItem value="coding">
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            Coding Challenge
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-900">Duration (minutes) *</Label>
                    <Input
                      type="number"
                      value={testForm.duration}
                      onChange={(e) =>
                        setTestForm((prev) => ({
                          ...prev,
                          duration: Number(e.target.value) || 0,
                        }))
                      }
                      placeholder="e.g., 60"
                      min="5"
                      className="premium-input"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Questions */}
              <div className="space-y-4 border-t border-slate-200/80 pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-1 rounded-full bg-gradient-to-r from-blue-600 to-blue-700"></div>
                    <div>
                      <Label className="text-lg font-bold text-slate-900">Test Questions</Label>
                      <p className="text-xs text-slate-500 mt-1">
                        Add minimum 1 question to create test
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={addQuestion}
                    className="border-blue-300 text-blue-600 hover:bg-blue-50/80 font-semibold transition-all"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Question
                  </Button>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {questions.map((question, index) => (
                    <Card key={question.id} className="premium-question-card border-slate-200/80 hover:border-blue-300/80 transition-all">
                      <CardContent className="space-y-4 p-5">
                        {/* Question Header */}
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs font-bold shadow-md">
                              {index + 1}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-900">Question {index + 1}</p>
                              <p className="text-xs text-slate-500">{question.type === "mcq" ? "Multiple Choice" : "Coding Problem"}</p>
                            </div>
                          </div>

                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50/80 transition-all"
                            onClick={() => removeQuestion(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Question Text */}
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold text-slate-700">Question Text *</Label>
                          <Textarea
                            value={question.text}
                            onChange={(e) =>
                              updateQuestion(index, "text", e.target.value)
                            }
                            placeholder="Enter the complete question..."
                            className="premium-textarea text-sm"
                          />
                        </div>

                        {/* Question Type Selection */}
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold text-slate-700">Question Type *</Label>
                          <Select
                            value={question.type}
                            onValueChange={(value) =>
                              updateQuestion(index, "type", value)
                            }
                          >
                            <SelectTrigger className="premium-select">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mcq">Multiple Choice Question</SelectItem>
                              <SelectItem value="coding">Coding Problem</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* MCQ Options or Coding Input */}
                        {question.type === "mcq" ? (
                          <div className="space-y-3 bg-slate-50/60 p-4 rounded-xl border border-slate-200/60">
                            <Label className="text-xs font-semibold text-slate-800">MCQ Options</Label>

                            <div className="space-y-2">
                              {question.options?.map((option, optionIndex) => (
                                <Input
                                  key={`${question.id}-${optionIndex}`}
                                  value={option}
                                  onChange={(e) => {
                                    const updated = [...question.options];
                                    updated[optionIndex] = e.target.value;
                                    updateQuestion(index, "options", updated);
                                  }}
                                  placeholder={`Option ${optionIndex + 1}`}
                                  className="premium-input text-sm"
                                />
                              ))}
                            </div>

                            <div className="pt-2 border-t border-slate-200/80">
                              <Label className="text-xs font-semibold text-green-700 mb-2 block">
                                ✓ Correct Answer
                              </Label>
                              <Input
                                value={question.correctAnswer}
                                onChange={(e) =>
                                  updateQuestion(
                                    index,
                                    "correctAnswer",
                                    e.target.value
                                  )
                                }
                                placeholder="Enter the correct option"
                                className="premium-input text-sm border-green-300/60 focus:border-green-500/60 bg-green-50/40"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3 bg-slate-50/60 p-4 rounded-xl border border-slate-200/60">
                            <Label className="text-xs font-semibold text-slate-800">
                              Test Cases (stdin → expected stdout)
                            </Label>
                            <p className="text-xs text-slate-500">
                              Students run code in a LeetCode-style editor. Add at least one case
                              with expected output.
                            </p>

                            {(question.testCases || [{ input: "", output: "" }]).map(
                              (testCase, caseIndex) => (
                                <div
                                  key={`${question.id}-tc-${caseIndex}`}
                                  className="space-y-2 rounded-lg border border-slate-200/80 bg-white/80 p-3"
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold text-slate-700">
                                      Case {caseIndex + 1}
                                    </span>
                                    {(question.testCases || []).length > 1 && (
                                      <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="h-7 text-red-500 hover:text-red-700"
                                        onClick={() => {
                                          const nextCases = [...(question.testCases || [])];
                                          nextCases.splice(caseIndex, 1);
                                          updateQuestion(index, "testCases", nextCases);
                                        }}
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </Button>
                                    )}
                                  </div>
                                  <Input
                                    value={testCase.input}
                                    onChange={(e) => {
                                      const nextCases = [...(question.testCases || [])];
                                      nextCases[caseIndex] = {
                                        ...nextCases[caseIndex],
                                        input: e.target.value,
                                      };
                                      updateQuestion(index, "testCases", nextCases);
                                    }}
                                    placeholder="Input (stdin), e.g. 5"
                                    className="premium-input text-sm font-mono"
                                  />
                                  <Input
                                    value={testCase.output}
                                    onChange={(e) => {
                                      const nextCases = [...(question.testCases || [])];
                                      nextCases[caseIndex] = {
                                        ...nextCases[caseIndex],
                                        output: e.target.value,
                                      };
                                      updateQuestion(index, "testCases", nextCases);
                                    }}
                                    placeholder="Expected output, e.g. 25"
                                    className="premium-input text-sm font-mono"
                                  />
                                </div>
                              ),
                            )}

                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="w-full border-dashed"
                              onClick={() => {
                                const nextCases = [
                                  ...(question.testCases || [{ input: "", output: "" }]),
                                  { input: "", output: "" },
                                ];
                                updateQuestion(index, "testCases", nextCases);
                              }}
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add Test Case
                            </Button>

                            <div className="pt-2 border-t border-slate-200/80">
                              <Label className="text-xs font-semibold text-slate-800">
                                Fallback expected output (if no test cases)
                              </Label>
                              <Textarea
                                value={question.correctAnswer}
                                onChange={(e) =>
                                  updateQuestion(index, "correctAnswer", e.target.value)
                                }
                                placeholder="Used when test cases are empty"
                                className="premium-textarea text-xs font-mono bg-slate-900/5 mt-2"
                              />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}

                  {questions.length === 0 && (
                    <div className="text-center py-8 border border-dashed border-slate-300/80 rounded-xl">
                      <HelpCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-sm text-slate-500">No questions added yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Dialog Footer */}
            <div className="border-t border-slate-200/80 pt-4 flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setIsTestDialogOpen(false)}
                className="transition-all"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateTest}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg transition-all"
              >
                Create Test
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tests Table / Empty State */}
      {filteredTests.length === 0 ? (
        <Card className="border-dashed border-slate-300/80 bg-gradient-to-br from-slate-50/80 to-blue-50/40">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="rounded-2xl bg-gradient-to-br from-blue-100/40 to-blue-50 p-4 mb-4">
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
            <p className="text-lg font-semibold text-slate-900">No tests created yet</p>
            <p className="text-sm text-slate-600 mt-2">
              Start by creating your first placement assessment
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden border-slate-200/80 shadow-lg hover:shadow-xl transition-all duration-300">
          <Table>
            <TableHeader className="bg-gradient-to-r from-slate-50 via-slate-50 to-blue-50/40 border-b-2 border-slate-200/80">
              <TableRow className="hover:bg-slate-100/50">
                <TableHead className="font-bold text-slate-900">Test Title</TableHead>
                <TableHead className="font-bold text-slate-900">Company</TableHead>
                <TableHead className="font-bold text-slate-900">Type</TableHead>
                <TableHead className="font-bold text-slate-900">Duration</TableHead>
                <TableHead className="font-bold text-slate-900">Questions</TableHead>
                <TableHead className="font-bold text-slate-900">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredTests.map((test, idx) => (
                <TableRow
                  key={test.id}
                  className={`border-b border-slate-100/80 transition-all duration-200 ${
                    idx % 2 === 0
                      ? "bg-white/50 hover:bg-blue-50/30"
                      : "bg-slate-50/30 hover:bg-blue-50/40"
                  }`}
                >
                  <TableCell className="font-semibold text-slate-900">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-6 rounded-full bg-gradient-to-b from-blue-600 to-blue-700"></div>
                      {test.title}
                    </div>
                  </TableCell>

                  <TableCell className="text-slate-600">{test.company || "-"}</TableCell>

                  <TableCell>
                    <Badge
                      className={`flex items-center gap-1 w-fit font-semibold ${
                        test.type === "coding"
                          ? "bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 border border-blue-300/50"
                          : test.type === "aptitude"
                          ? "bg-gradient-to-r from-purple-100 to-purple-50 text-purple-700 border border-purple-300/50"
                          : "bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border border-slate-300/50"
                      }`}
                    >
                      {testTypeIcons[test.type]}
                      {test.type.charAt(0).toUpperCase() + test.type.slice(1)}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-slate-600">
                    <div className="flex items-center gap-2 font-medium">
                      <Clock className="h-4 w-4 text-blue-500" />
                      {test.duration} min
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2 font-semibold text-slate-900">
                      <HelpCircle className="h-4 w-4 text-blue-500" />
                      {test.questions?.length ?? 0}
                    </div>
                  </TableCell>

                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-700 hover:bg-red-50/80 transition-all font-semibold"
                      onClick={async () => {
                        if (confirm("Are you sure you want to delete this test?")) {
                          try {
                            await deleteTest(test.id);
                          } catch (err) {
                            console.error("Delete failed:", err);
                          }
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      <style>{`
        .premium-input {
          border-color: rgb(203, 213, 225, 0.8);
          background-color: rgba(255, 255, 255, 0.95);
          border-radius: 0.75rem;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
        }

        .premium-input:focus {
          border-color: rgba(59, 130, 246, 0.8);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }

        .premium-textarea {
          border-color: rgb(203, 213, 225, 0.8);
          background-color: rgba(255, 255, 255, 0.95);
          border-radius: 0.75rem;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
          resize: none;
        }

        .premium-textarea:focus {
          border-color: rgba(59, 130, 246, 0.8);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }

        .premium-select {
          border-color: rgb(203, 213, 225, 0.8);
          background-color: rgba(255, 255, 255, 0.95);
          border-radius: 0.75rem;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
        }

        .premium-select:focus {
          border-color: rgba(59, 130, 246, 0.8);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }

        .premium-question-card {
          border-color: rgb(203, 213, 225, 0.8);
          background-color: rgba(255, 255, 255, 0.95);
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .premium-question-card:hover {
          border-color: rgba(59, 130, 246, 0.8);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </TabsContent>
  );
}