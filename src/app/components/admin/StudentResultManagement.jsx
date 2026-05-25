import React from "react";
import { TabsContent } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

import { ScrollArea } from "../ui/scroll-area";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import { Avatar, AvatarFallback } from "../ui/avatar";
import { BarChart3 } from "lucide-react";

export default function StudentResultManagement({
  filteredResultTests,
  allTestResults,
  students,
  allUsers,
  tests,
  setSelectedStudent,
  scorePercent,
  scoreTone,
  initials,
}) {
  return (
    <TabsContent value="results" className="space-y-6">
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
            <BarChart3 className="h-5 w-5 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
            Student Results
          </h2>
        </div>

        <p className="text-sm text-slate-600 ml-11">
          Test-wise attempts and scores. Click any student to open their profile.
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-2 ml-11">
          <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
            {students.length} students
          </Badge>

          <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
            {tests.length} tests
          </Badge>

          <Badge variant="outline" className="border-blue-200/80 text-blue-700">
            {allTestResults.length} total attempts
          </Badge>
        </div>
      </div>

      <Card className="border-slate-200/80 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-slate-50/80 to-blue-50/40 border-b border-slate-200/60">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            <div>
              <CardTitle className="text-xl">Test-wise Performance</CardTitle>
              <CardDescription className="mt-1">
                Expand a test to see who attempted it, who is pending, and individual scores.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          {filteredResultTests.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300/80 bg-gradient-to-br from-slate-50/80 to-blue-50/40 p-8 text-center">
              <p className="text-sm font-semibold text-slate-900">
                No tests match your search
              </p>

              <p className="mt-1 text-sm text-slate-600">
                Try a different keyword.
              </p>
            </div>
          ) : (
            <Accordion
              type="multiple"
              className="w-full"
            >
              {filteredResultTests.map((test) => {
                const attempts =
                  allTestResults
                    .filter(
                      (result) =>
                        result.testId === test.id
                    )
                    .slice()
                    .sort(
                      (a, b) =>
                        new Date(
                          b.completedAt
                        ) -
                        new Date(
                          a.completedAt
                        )
                    );

                const attemptedStudentIds =
                  new Set(
                    attempts.map(
                      (result) =>
                        result.userId
                    )
                  );

                const pendingStudents =
                  students
                    .filter(
                      (student) =>
                        !attemptedStudentIds.has(
                          student.id
                        )
                    )
                    .slice()
                    .sort((a, b) =>
                      (
                        a.name || ""
                      ).localeCompare(
                        b.name || ""
                      )
                    );

                const averagePercent =
                  attempts.length > 0
                    ? Math.round(
                        attempts.reduce(
                          (
                            total,
                            result
                          ) =>
                            total +
                            scorePercent(
                              result
                            ),
                          0
                        ) /
                          attempts.length
                      )
                    : 0;

                return (
                  <AccordionItem
                    key={test.id}
                    value={String(test.id)}
                    className="border-slate-200/70"
                  >
                    <AccordionTrigger className="hover:no-underline hover:bg-blue-50/40 px-4 py-3 rounded-lg transition-colors">
                      <div className="flex w-full items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-950">
                            {test.title}
                          </p>

                          <p className="truncate text-xs text-slate-600 md:max-w-[44rem]">
                            {test.description ||
                              "No description provided."}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 pt-2">
                            {test.company && (
                              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                                {test.company}
                              </Badge>
                            )}

                            {test.type && (
                              <Badge variant="outline" className="border-blue-200 text-blue-700">
                                {test.type}
                              </Badge>
                            )}

                            {test.duration && (
                              <Badge variant="outline" className="border-blue-200 text-blue-700">
                                {
                                  test.duration
                                }{" "}
                                min
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <div className="flex flex-wrap items-center justify-end gap-2">
                            <Badge
                              variant="outline"
                              className="border-blue-200/80 bg-blue-50 text-blue-700"
                            >
                              {
                                attempts.length
                              }{" "}
                              attempted
                            </Badge>

                            <Badge
                              variant="outline"
                              className="border-orange-200/80 bg-orange-50 text-orange-700"
                            >
                              {
                                pendingStudents.length
                              }{" "}
                              pending
                            </Badge>

                            <Badge
                              variant="outline"
                              className={scoreTone(
                                averagePercent
                              )}
                            >
                              Avg{" "}
                              {
                                averagePercent
                              }
                              %
                            </Badge>
                          </div>

                          <p className="text-xs text-slate-500">
                            {attempts.length >
                            0
                              ? "Latest attempt shown first"
                              : "No attempts yet"}
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="pt-4">
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        {/* Attempted Students */}
                        <Card className="border-slate-200/80 shadow-md">
                          <CardHeader className="bg-gradient-to-r from-slate-50/80 to-blue-50/40 border-b border-slate-200/60 pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
                              Attempted (
                              {
                                attempts.length
                              }
                              )
                            </CardTitle>

                            <CardDescription>
                              Students who submitted this test.
                            </CardDescription>
                          </CardHeader>

                          <CardContent className="pt-4">
                            <div className="overflow-hidden rounded-xl border border-slate-200/70 bg-white">
                              <ScrollArea className="h-[340px]">
                                <Table>
                                  <TableHeader>
                                    <TableRow className="bg-gradient-to-r from-slate-50/80 to-blue-50/40 border-b border-slate-200/60">
                                      <TableHead className="font-semibold text-slate-900">
                                        Student
                                      </TableHead>

                                      <TableHead className="font-semibold text-slate-900">
                                        Score
                                      </TableHead>

                                      <TableHead className="font-semibold text-slate-900">
                                        Completed
                                      </TableHead>
                                    </TableRow>
                                  </TableHeader>

                                  <TableBody>
                                    {attempts.map(
                                      (
                                        attempt
                                      ) => {
                                        const student =
                                          allUsers.find(
                                            (
                                              u
                                            ) =>
                                              u.id ===
                                              attempt.userId
                                          );

                                        const percent =
                                          scorePercent(
                                            attempt
                                          );

                                        return (
                                          <TableRow
                                            key={
                                              attempt.id
                                            }
                                            className="hover:bg-blue-50/40 transition-colors"
                                          >
                                            <TableCell>
                                              <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9 bg-gradient-to-br from-blue-400 to-blue-600">
                                                  <AvatarFallback className="text-white font-semibold">
                                                    {initials(
                                                      student?.name
                                                    )}
                                                  </AvatarFallback>
                                                </Avatar>

                                                <div>
                                                  <Button
                                                    variant="link"
                                                    size="sm"
                                                    className="h-auto p-0 text-blue-600 hover:text-blue-700"
                                                    onClick={() =>
                                                      setSelectedStudent(
                                                        student
                                                      )
                                                    }
                                                  >
                                                    {
                                                      student?.name
                                                    }
                                                  </Button>

                                                  <p className="text-xs text-slate-500">
                                                    {
                                                      student?.email
                                                    }
                                                  </p>
                                                </div>
                                              </div>
                                            </TableCell>

                                            <TableCell>
                                              <Badge
                                                variant="outline"
                                                className={scoreTone(
                                                  percent
                                                )}
                                              >
                                                {
                                                  attempt.score
                                                }
                                                /
                                                {
                                                  attempt.totalQuestions
                                                }{" "}
                                                (
                                                {
                                                  percent
                                                }
                                                %)
                                              </Badge>
                                            </TableCell>

                                            <TableCell className="text-slate-600">
                                              {new Date(
                                                attempt.completedAt
                                              ).toLocaleDateString()}
                                            </TableCell>
                                          </TableRow>
                                        );
                                      }
                                    )}
                                  </TableBody>
                                </Table>
                              </ScrollArea>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Pending Students */}
                        <Card className="border-slate-200/80 shadow-md">
                          <CardHeader className="bg-gradient-to-r from-slate-50/80 to-blue-50/40 border-b border-slate-200/60 pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <span className="inline-block w-2 h-2 rounded-full bg-orange-500"></span>
                              Pending (
                              {
                                pendingStudents.length
                              }
                              )
                            </CardTitle>

                            <CardDescription>
                              Students who have not attempted this test yet.
                            </CardDescription>
                          </CardHeader>

                          <CardContent className="pt-4">
                            <div className="overflow-hidden rounded-xl border border-slate-200/70 bg-white">
                              <ScrollArea className="h-[340px]">
                                <Table>
                                  <TableHeader>
                                    <TableRow className="bg-gradient-to-r from-slate-50/80 to-blue-50/40 border-b border-slate-200/60">
                                      <TableHead className="font-semibold text-slate-900">
                                        Student
                                      </TableHead>

                                      <TableHead className="font-semibold text-slate-900">
                                        Status
                                      </TableHead>
                                    </TableRow>
                                  </TableHeader>

                                  <TableBody>
                                    {pendingStudents.map(
                                      (
                                        student
                                      ) => (
                                        <TableRow
                                          key={
                                            student.id
                                          }
                                          className="hover:bg-blue-50/40 transition-colors"
                                        >
                                          <TableCell>
                                            <div className="flex items-center gap-3">
                                              <Avatar className="h-9 w-9 bg-gradient-to-br from-blue-400 to-blue-600">
                                                <AvatarFallback className="text-white font-semibold">
                                                  {initials(
                                                    student.name
                                                  )}
                                                </AvatarFallback>
                                              </Avatar>

                                              <Button
                                                variant="link"
                                                size="sm"
                                                className="h-auto p-0 text-blue-600 hover:text-blue-700"
                                                onClick={() =>
                                                  setSelectedStudent(
                                                    student
                                                  )
                                                }
                                              >
                                                {
                                                  student.name
                                                }
                                              </Button>
                                            </div>
                                          </TableCell>

                                          <TableCell>
                                            <Badge
                                              variant="outline"
                                              className="border-orange-200/80 bg-orange-50 text-orange-700 font-semibold"
                                            >
                                              Not Taken
                                            </Badge>
                                          </TableCell>
                                        </TableRow>
                                      )
                                    )}
                                  </TableBody>
                                </Table>
                              </ScrollArea>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          )}
        </CardContent>
      </Card>
    </TabsContent>
  );
}