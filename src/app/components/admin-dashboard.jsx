import React, { Suspense, lazy, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs } from "./ui/tabs";

import TestManagement from "./admin/TestManagement";
import StudyMaterialManagement from "./admin/StudyMaterialManagement";
import ContestManagement from "./admin/ContestManagement";
import StudentResultManagement from "./admin/StudentResultManagement";

import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { ScrollArea } from "./ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import {
  BookOpen,
  Calendar,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Sparkles,
  Trophy,
  Trash2,
  Users,
  X,
  MessageSquare,
} from "lucide-react";

const AlumniGuidance = lazy(() =>
  import("./alumni-guidance").then((m) => ({ default: m.AlumniGuidance })),
);

function initials(name) {
  if (!name) return "?";
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "?";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return `${first}${last}`.toUpperCase();
}

function scorePercent(result) {
  if (!result?.totalQuestions) return 0;
  return Math.round((result.score / result.totalQuestions) * 100);
}

function scoreTone(percent) {
  if (percent >= 80) return "border-emerald-200/80 bg-emerald-50 text-emerald-700";
  if (percent >= 60) return "border-blue-200/80 bg-blue-50 text-blue-700";
  if (percent >= 40) return "border-amber-200/80 bg-amber-50 text-amber-700";
  return "border-rose-200/80 bg-rose-50 text-rose-700";
}

function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-8 text-center">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
    </div>
  );
}

export function AdminDashboard() {
  const {
    user,
    logout,
    tests,
    addTest,
    deleteTest,
    studyMaterials,
    addStudyMaterial,
    deleteStudyMaterial,
    contests,
    addContest,
    allTestResults,
    allUsers,
  } = useApp();

  const [activeView, setActiveView] = useState("tests");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTestDialogOpen, setIsTestDialogOpen] = useState(false);
  const [isMaterialDialogOpen, setIsMaterialDialogOpen] = useState(false);
  const [isContestDialogOpen, setIsContestDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [testForm, setTestForm] = useState({
    title: "",
    description: "",
    type: "aptitude",
    duration: 60,
    company: "",
  });
  const [questions, setQuestions] = useState([]);

  const [materialForm, setMaterialForm] = useState({
    title: "",
    company: "",
    type: "pdf",
    url: "",
    description: "",
    file: null,
  });

  const [contestForm, setContestForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    selectedTests: [],
  });

  const students = useMemo(
    () => allUsers.filter((entry) => entry.role === "student"),
    [allUsers],
  );

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredTests = normalizedSearch
    ? tests.filter((test) =>
      [test.title, test.description, test.company, test.type]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    )
    : tests;

  const filteredMaterials = normalizedSearch
    ? studyMaterials.filter((material) =>
      [material.title, material.company, material.type, material.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    )
    : studyMaterials;

  const filteredContests = normalizedSearch
    ? contests.filter((contest) =>
      [contest.title, contest.description, contest.startDate, contest.endDate]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    )
    : contests;

  const filteredResultTests = normalizedSearch
    ? tests.filter((test) =>
      [test.title, test.description, test.company, test.type]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    )
    : tests;

  const searchPlaceholder =
    activeView === "materials"
      ? "Search materials..."
      : activeView === "contests"
        ? "Search contests..."
        : activeView === "results"
          ? "Search test results..."
          : activeView === "feedback"
            ? "Search student feedback..."
            : "Search tests...";

  const navItems = useMemo(
    () => [
      { id: "tests", label: "Manage Tests", icon: LayoutDashboard },
      { id: "materials", label: "Study Materials", icon: BookOpen },
      { id: "contests", label: "Contests", icon: Trophy },
      { id: "results", label: "Student Results", icon: FileText },
      { id: "feedback", label: "Student Feedback", icon: MessageSquare },
    ],
    [],
  );

  const addQuestion = () => {
    setQuestions((current) => [
      ...current,
      {
        id: Date.now().toString(),
        text: "",
        type: "mcq",
        options: ["", "", "", ""],
        correctAnswer: "",
      },
    ]);
  };

  const updateQuestion = (index, field, value) => {
    setQuestions((current) => {
      const next = [...current];
      const updated = { ...next[index], [field]: value };
      if (field === "type" && value === "coding" && !updated.testCases?.length) {
        updated.testCases = [{ input: "", output: "" }];
      }
      next[index] = updated;
      return next;
    });
  };

  const removeQuestion = (index) => {
    setQuestions((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  const handleCreateTest = async () => {
    if (!testForm.title.trim() || questions.length === 0) return;
    await addTest({ ...testForm, questions });
    setTestForm({
      title: "",
      description: "",
      type: "aptitude",
      duration: 60,
      company: "",
    });
    setQuestions([]);
    setIsTestDialogOpen(false);
  };

  const handleCreateMaterial = async () => {
    if (!materialForm.title.trim() || !materialForm.company.trim()) return;
    if (!materialForm.url.trim() && !materialForm.file) return;
    await addStudyMaterial(materialForm);
    setMaterialForm({
      title: "",
      company: "",
      type: "pdf",
      url: "",
      description: "",
      file: null,
    });
    setIsMaterialDialogOpen(false);
  };

  const handleCreateContest = async () => {
    if (!contestForm.title.trim() || !contestForm.startDate || !contestForm.endDate) return;
    await addContest({
      title: contestForm.title,
      description: contestForm.description,
      startDate: contestForm.startDate,
      endDate: contestForm.endDate,
      tests: contestForm.selectedTests,
    });
    setContestForm({
      title: "",
      description: "",
      startDate: "",
      endDate: "",
      selectedTests: [],
    });
    setIsContestDialogOpen(false);
  };

  const toggleContestTest = (testId) => {
    setContestForm((current) => ({
      ...current,
      selectedTests: current.selectedTests.includes(testId)
        ? current.selectedTests.filter((id) => id !== testId)
        : [...current.selectedTests, testId],
    }));
  };

  const selectedStudentResults = selectedStudent
    ? allTestResults
      .filter((result) => result.userId === selectedStudent.id)
      .slice()
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
    : [];

  return (
    <div className="app-shell flex min-h-screen bg-slate-50">
      {isSidebarOpen ? (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200/60 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl transition-transform duration-300 rounded-r-3xl ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_12px_24px_-12px_rgba(37,99,235,0.7)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">Admin Dashboard</p>
              <p className="text-xs text-slate-500">Control Center</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="mb-8 hidden items-center gap-3 lg:flex">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_16px_32px_-14px_rgba(37,99,235,0.8)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-slate-900">Admin Dashboard</p>
            <p className="text-xs text-slate-500">Control Center</p>
          </div>
        </div>

        <div className="mb-4 rounded-2xl border border-slate-200/70 bg-slate-50/60 p-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Main
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`group w-full rounded-2xl px-4 py-3 text-left transition ${
                  active
                    ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_16px_30px_-16px_rgba(37,99,235,0.9)]"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                } flex items-center gap-3`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    active ? "bg-white/15" : "bg-slate-100 group-hover:bg-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-white" : "text-slate-600"}`} />
                </span>
                <span className="font-semibold">{item.label}</span>
                {active ? <span className="ml-auto h-2 w-2 rounded-full bg-white/80" /> : null}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-6">
          <Button
            variant="outline"
            className="w-full rounded-2xl border-slate-200/80 bg-white/70 text-slate-700 shadow-sm hover:bg-slate-100"
            onClick={() => {
              setIsSidebarOpen(false);
              logout();
            }}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      <div className={`min-w-0 flex-1 transition-all duration-300 ${isSidebarOpen ? "lg:ml-72" : ""}`}>
        <header className="sticky top-0 z-20 bg-slate-50/60 backdrop-blur-xl">
          <div className="mx-4 mt-4 rounded-2xl border border-slate-200/70 bg-white/80 shadow-[0_12px_32px_-24px_rgba(15,23,42,0.55)] md:mx-8">
            <div className="flex flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsSidebarOpen((open) => !open)}
                  className="shrink-0 rounded-2xl border-slate-200/80 bg-white/80 shadow-sm"
                  aria-label={isSidebarOpen ? "Hide side panel" : "Open side panel"}
                >
                  <Menu className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="section-title text-slate-900">{user?.name}</h1>
                  <p className="section-subtitle text-slate-600">
                    Welcome, build tests and manage placement prep.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    aria-label="Search"
                    placeholder={searchPlaceholder}
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    className="h-11 w-80 rounded-2xl border border-slate-200/70 bg-white/90 pl-10 pr-4 text-sm text-slate-700 shadow-[0_12px_24px_-18px_rgba(15,23,42,0.7)]"
                  />
                </div>
                <div className="lg:hidden">
                  <Button variant="outline" className="rounded-2xl" onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto px-5 pb-4 lg:hidden">
              <div className="flex min-w-max items-center gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                      activeView === item.id
                        ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_10px_20px_-12px_rgba(37,99,235,0.9)]"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {item.label.replace("Manage ", "")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-8 md:px-8">
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
            <Card className="metric-card border-0 hover-rise">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-white/20 p-3">
                    <LayoutDashboard className="h-6 w-6 text-blue-100" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-100">Total Tests</p>
                    <p className="text-3xl font-bold text-white">{tests.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="metric-card border-0 hover-rise">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-white/20 p-3">
                    <BookOpen className="h-6 w-6 text-blue-100" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-100">Study Materials</p>
                    <p className="text-3xl font-bold text-white">{studyMaterials.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="metric-card border-0 hover-rise">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-white/20 p-3">
                    <Trophy className="h-6 w-6 text-blue-100" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-100">Contests</p>
                    <p className="text-3xl font-bold text-white">{contests.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="metric-card border-0 hover-rise">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-white/20 p-3">
                    <Users className="h-6 w-6 text-blue-100" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-100">Students</p>
                    <p className="text-3xl font-bold text-white">{students.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {activeView === "feedback" ? (
            <Suspense fallback={<div className="p-4">Loading feedback…</div>}>
              <AlumniGuidance searchQuery={searchQuery} />
            </Suspense>
          ) : (
            <Tabs value={activeView} className="space-y-6">
              <TestManagement
                filteredTests={filteredTests}
                isTestDialogOpen={isTestDialogOpen}
                setIsTestDialogOpen={setIsTestDialogOpen}
                testForm={testForm}
                setTestForm={setTestForm}
                questions={questions}
                addQuestion={addQuestion}
                updateQuestion={updateQuestion}
                removeQuestion={removeQuestion}
                handleCreateTest={handleCreateTest}
                deleteTest={deleteTest}
              />

              <StudyMaterialManagement
                filteredMaterials={filteredMaterials}
                isMaterialDialogOpen={isMaterialDialogOpen}
                setIsMaterialDialogOpen={setIsMaterialDialogOpen}
                materialForm={materialForm}
                setMaterialForm={setMaterialForm}
                handleCreateMaterial={handleCreateMaterial}
                deleteStudyMaterial={deleteStudyMaterial}
              />

              <ContestManagement
                filteredContests={filteredContests}
                tests={tests}
                contestForm={contestForm}
                setContestForm={setContestForm}
                isContestDialogOpen={isContestDialogOpen}
                setIsContestDialogOpen={setIsContestDialogOpen}
                toggleContestTest={toggleContestTest}
                handleCreateContest={handleCreateContest}
              />

              <StudentResultManagement
                filteredResultTests={filteredResultTests}
                allTestResults={allTestResults}
                students={students}
                allUsers={allUsers}
                tests={tests}
                setSelectedStudent={setSelectedStudent}
                scorePercent={scorePercent}
                scoreTone={scoreTone}
                initials={initials}
              />
            </Tabs>
          )}
        </main>
      </div>

      <Dialog open={!!selectedStudent} onOpenChange={(open) => !open && setSelectedStudent(null)}>
        <DialogContent className="max-w-2xl glass-panel border border-white/60">
          <DialogHeader>
            <DialogTitle>Student Profile</DialogTitle>
            <DialogDescription>Profile and test history for the selected student.</DialogDescription>
          </DialogHeader>

          {selectedStudent ? (
            <div className="space-y-5 pt-2">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Avatar className="h-12 w-12 ring-2 ring-white/70 shadow-sm">
                  <AvatarFallback className="bg-gradient-to-br from-blue-600 to-violet-600 font-semibold text-white">
                    {initials(selectedStudent.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-xl font-semibold text-slate-900">{selectedStudent.name}</p>
                  <p className="truncate text-sm text-slate-600">{selectedStudent.email}</p>
                </div>
                <div className="flex items-center gap-2 sm:ml-auto">
                  <Badge variant="secondary">{selectedStudent.role}</Badge>
                  <Badge variant="outline">Joined {new Date(selectedStudent.createdAt).toLocaleDateString()}</Badge>
                </div>
              </div>

              <Card className="bg-white/80 shadow-none">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Test History</CardTitle>
                  <CardDescription>Scores for tests attempted by this student.</CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedStudentResults.length === 0 ? (
                    <EmptyState title="No test results yet" description="This student has not submitted any tests." />
                  ) : (
                    <div className="overflow-hidden rounded-xl border border-slate-200/70">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-slate-50/70">
                            <TableHead>Test</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead>Completed</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {selectedStudentResults.map((result) => {
                            const percent = scorePercent(result);
                            return (
                              <TableRow key={result.id}>
                                <TableCell className="font-medium text-slate-900">{result.testTitle}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-slate-900">
                                      {result.score}/{result.totalQuestions}
                                    </span>
                                    <Badge variant="outline" className={scoreTone(percent)}>
                                      {percent}%
                                    </Badge>
                                  </div>
                                </TableCell>
                                <TableCell className="text-slate-600">
                                  {new Date(result.completedAt).toLocaleDateString()}
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
