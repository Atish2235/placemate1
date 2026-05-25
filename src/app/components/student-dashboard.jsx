import React, { Suspense, lazy, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  BookOpen,
  Code,
  Brain,
  Trophy,
  MessageSquare,
  BarChart3,
  LogOut,
  Clock,
  CheckCircle2,
  Play,
  Users,
  Calendar,
  Bot,
  Search,
  LayoutDashboard,
  FileText,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import { TestInterface } from "./test-interface";

const VisualReports = lazy(() => import("./visual-reports").then((m) => ({ default: m.VisualReports })));
const StudyMaterials = lazy(() => import("./study-materials").then((m) => ({ default: m.StudyMaterials })));
const AlumniGuidance = lazy(() => import("./alumni-guidance").then((m) => ({ default: m.AlumniGuidance })));
const AIChatbot = lazy(() => import("./ai-chatbot").then((m) => ({ default: m.AIChatbot })));

function SectionLoader() {
  return (
    <div className="space-y-4 p-4 md:p-8">
      <div className="h-9 w-64 rounded-xl bg-slate-200/80 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-40 rounded-2xl bg-slate-200/70 animate-pulse" />
        <div className="h-40 rounded-2xl bg-slate-200/70 animate-pulse" />
        <div className="h-40 rounded-2xl bg-slate-200/70 animate-pulse" />
      </div>
    </div>
  );
}

export function StudentDashboard() {
  const { user, logout, tests, testResults, contests, joinContest } = useApp();
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const userResults = testResults.filter((r) => r.userId === user?.id);
  const completedTestIds = userResults.map((r) => r.testId);
  const availableTests = tests.filter((t) => !completedTestIds.includes(t.id));
  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const filteredAvailableTests = normalizedSearchQuery
    ? availableTests.filter((test) =>
        [test.title, test.description, test.company, test.type]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearchQuery),
      )
    : availableTests;
  const filteredCompletedResults = normalizedSearchQuery
    ? userResults.filter((result) =>
        [result.testTitle, result.score, result.totalQuestions, result.completedAt]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearchQuery),
      )
    : userResults;
  const filteredContests = normalizedSearchQuery
    ? contests.filter((contest) =>
        [contest.title, contest.description]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearchQuery),
      )
    : contests;

  const totalScore = userResults.reduce((sum, r) => sum + r.score, 0);
  const totalQuestions = userResults.reduce((sum, r) => sum + r.totalQuestions, 0);
  const averageScore = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

  const completedTests = tests.filter((t) => completedTestIds.includes(t.id));
  const aptitudeSolvedCount = completedTests.filter((t) => t.type === "aptitude").length;
  const codingSolvedCount = completedTests.filter((t) => t.type === "coding").length;

  const navItems = useMemo(
    () => [
      { id: "dashboard", label: "Test Portal", icon: LayoutDashboard },
      { id: "reports", label: "My Reports", icon: BarChart3 },
      { id: "materials", label: "Study Material", icon: FileText },
      { id: "alumni", label: "Student Feedback", icon: MessageSquare },
      { id: "chatbot", label: "AI Assistant", icon: Bot },
    ],
    [],
  );

  const startTest = (testId) => {
    setSelectedTestId(testId);
    setActiveView("test");
  };

  const handleTestComplete = () => {
    setSelectedTestId(null);
    setActiveView("dashboard");
  };

  const handleNavSelect = (viewId) => {
    setActiveView(viewId);
  };

  const searchPlaceholder =
    activeView === "materials"
      ? "Search study materials..."
      : activeView === "alumni"
      ? "Search student feedback..."
      : activeView === "dashboard"
      ? "Search tests or contests..."
      : "Search...";

  if (activeView === "test" && selectedTestId) {
    return <TestInterface testId={selectedTestId} onComplete={handleTestComplete} />;
  }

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
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200/60 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl transition-transform duration-300 rounded-r-3xl ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_12px_24px_-12px_rgba(37,99,235,0.7)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">PlaceMate</p>
              <p className="text-xs text-slate-500">Placement Suite</p>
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
            <p className="text-2xl font-bold tracking-tight text-slate-900">PlaceMate</p>
            <p className="text-xs text-slate-500">Placement Suite</p>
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
                onClick={() => handleNavSelect(item.id)}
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
            <LogOut className="h-4 w-4 mr-2" /> Logout
          </Button>
        </div>
      </aside>

      <div className={`flex-1 min-w-0 transition-all duration-300 ${isSidebarOpen ? "lg:ml-72" : ""}`}>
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
                  <h1 className="section-title text-slate-900">Welcome back, {user?.name}</h1>
                  <p className="section-subtitle text-slate-600">
                    Ready to continue your placement preparation?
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
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-11 w-80 rounded-2xl border border-slate-200/70 bg-white/90 pl-10 pr-4 text-sm text-slate-700 shadow-[0_12px_24px_-18px_rgba(15,23,42,0.7)]"
                  />
                </div>
                <div className="lg:hidden">
                  <Button variant="outline" className="rounded-2xl" onClick={logout}>
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </Button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto px-5 pb-4 lg:hidden">
              <div className="flex min-w-max items-center gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavSelect(item.id)}
                    className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                      activeView === item.id
                        ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_10px_20px_-12px_rgba(37,99,235,0.9)]"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 md:px-8 py-8">
          {activeView === "dashboard" && (
            <div className="fade-up">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                <Card className="metric-card hover-rise border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">Aptitude Solved</p>
                        <p className="text-3xl font-bold">{aptitudeSolvedCount}</p>
                      </div>
                      <CheckCircle2 className="h-12 w-12 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="metric-card hover-rise border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">Average Score</p>
                        <p className="text-3xl font-bold">{averageScore}%</p>
                      </div>
                      <BarChart3 className="h-12 w-12 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="metric-card hover-rise border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">Coding Solved</p>
                        <p className="text-3xl font-bold">{codingSolvedCount}</p>
                      </div>
                      <Brain className="h-12 w-12 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="metric-card hover-rise border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">Active Contests</p>
                        <p className="text-3xl font-bold">{contests.length}</p>
                      </div>
                      <Trophy className="h-12 w-12 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="tests" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="tests">Available Tests</TabsTrigger>
                  <TabsTrigger value="completed">Completed Tests</TabsTrigger>
                  <TabsTrigger value="contests">Contests</TabsTrigger>
                </TabsList>

                <TabsContent value="tests" className="space-y-4">
                  <h2 className="text-xl font-semibold">Available Tests</h2>
                  {filteredAvailableTests.length === 0 ? (
                    <Card>
                      <CardContent className="p-8 text-center text-slate-500">
                        <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
                        <p>
                          {normalizedSearchQuery
                            ? "No available tests match your search."
                            : "You've completed all available tests! Check back later for more."}
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {filteredAvailableTests.map((test) => (
                        <Card key={test.id} className="hover-rise">
                          <CardHeader>
                            <div className="flex justify-between items-start">
                              <Badge
                                variant={
                                  test.type === "coding"
                                    ? "default"
                                    : test.type === "aptitude"
                                    ? "secondary"
                                    : "outline"
                                }
                              >
                                {test.type === "coding" && <Code className="h-3 w-3 mr-1" />}
                                {test.type === "aptitude" && <Brain className="h-3 w-3 mr-1" />}
                                {test.type}
                              </Badge>
                              {test.company && <Badge variant="outline">{test.company}</Badge>}
                            </div>
                            <CardTitle className="text-lg">{test.title}</CardTitle>
                            <CardDescription>{test.description}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" /> {test.duration} min
                              </span>
                              <span>{test.questions.length} questions</span>
                            </div>
                            <Button className="w-full" onClick={() => startTest(test.id)}>
                              <Play className="h-4 w-4 mr-2" /> Start Test
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="completed" className="space-y-4">
                  <h2 className="text-xl font-semibold">Completed Tests</h2>
                  {filteredCompletedResults.length === 0 ? (
                    <Card>
                      <CardContent className="p-8 text-center text-slate-500">
                        <Brain className="h-12 w-12 mx-auto mb-4 text-slate-400" />
                        <p>
                          {normalizedSearchQuery
                            ? "No completed tests match your search."
                            : "No tests completed yet. Start a test to see your results here!"}
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="space-y-4">
                      {filteredCompletedResults.map((result) => {
                        const percentage = Math.round((result.score / result.totalQuestions) * 100);
                        return (
                          <Card key={result.id} className="hover-rise">
                            <CardContent className="p-6">
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <h3 className="font-semibold">{result.testTitle}</h3>
                                  <p className="text-sm text-slate-500">
                                    Completed on {new Date(result.completedAt).toLocaleDateString()}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="text-2xl font-bold text-blue-600">{percentage}%</p>
                                  <p className="text-sm text-slate-500">
                                    {result.score}/{result.totalQuestions} correct
                                  </p>
                                </div>
                              </div>
                              <Progress value={percentage} />
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="contests" className="space-y-4">
                  <h2 className="text-xl font-semibold">Active Contests</h2>
                  {filteredContests.length === 0 ? (
                    <Card>
                      <CardContent className="p-8 text-center text-slate-500">
                        <Trophy className="h-12 w-12 mx-auto mb-4 text-slate-400" />
                        <p>{normalizedSearchQuery ? "No contests match your search." : "No active contests at the moment."}</p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      {filteredContests.map((contest) => {
                        const isJoined = contest.participants.includes(user?.id || "");
                        const isActive =
                          new Date() >= new Date(contest.startDate) && new Date() <= new Date(contest.endDate);
                        return (
                          <Card key={contest.id} className="hover-rise">
                            <CardHeader>
                              <div className="flex items-center gap-2">
                                <Trophy className="h-5 w-5 text-yellow-500" />
                                <CardTitle>{contest.title}</CardTitle>
                              </div>
                              <CardDescription>{contest.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                <div className="flex items-center gap-4 text-sm text-slate-600">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(contest.startDate).toLocaleDateString()} -{" "}
                                    {new Date(contest.endDate).toLocaleDateString()}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1 text-sm text-slate-600">
                                  <Users className="h-4 w-4" />
                                  {contest.participants.length} participants
                                </div>
                                {isJoined ? (
                                  <Badge variant="secondary" className="w-full justify-center py-2">
                                    <CheckCircle2 className="h-4 w-4 mr-2" /> Already Joined
                                  </Badge>
                                ) : (
                                  <Button
                                    className="w-full"
                                    onClick={async () => {
                                      try {
                                        await joinContest(contest.id);
                                      } catch {
                                      }
                                    }}
                                    disabled={!isActive}
                                  >
                                    {isActive ? "Join Contest" : "Contest Not Active"}
                                  </Button>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          )}

          {activeView !== "dashboard" && (
            <Suspense fallback={<SectionLoader />}>
              {activeView === "reports" && <VisualReports />}
              {activeView === "materials" && <StudyMaterials searchQuery={searchQuery} />}
              {activeView === "alumni" && <AlumniGuidance searchQuery={searchQuery} />}
              {activeView === "chatbot" && <AIChatbot />}
            </Suspense>
          )}
        </main>
      </div>
    </div>
  );
}
