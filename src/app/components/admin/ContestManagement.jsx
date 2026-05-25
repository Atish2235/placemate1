import React from "react";
import { TabsContent } from "../ui/tabs";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

import { ScrollArea } from "../ui/scroll-area";

import {
  Trophy,
  Plus,
  Calendar,
  Users,
} from "lucide-react";

export default function ContestManagement({
  filteredContests,
  tests,
  contestForm,
  setContestForm,
  isContestDialogOpen,
  setIsContestDialogOpen,
  toggleContestTest,
  handleCreateContest,
}) {
  return (
    <TabsContent value="contests" className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
              <Trophy className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              Contests
            </h2>
          </div>
          <p className="text-sm text-slate-600 ml-11">
            Launch events that bundle tests into practice challenges
          </p>
        </div>

        <Dialog
          open={isContestDialogOpen}
          onOpenChange={setIsContestDialogOpen}
        >
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300">
              <Plus className="h-4 w-4" />
              Create Contest
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader className="border-b border-slate-200/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                  <Plus className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <DialogTitle className="text-2xl">Create Contest</DialogTitle>
                  <DialogDescription className="mt-1">
                    Set dates and choose which tests are included
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto pr-4 space-y-6 py-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">Title *</Label>
                <Input
                  value={contestForm.title}
                  onChange={(e) =>
                    setContestForm((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  placeholder="Contest title"
                  className="premium-input"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">Description</Label>
                <Textarea
                  value={contestForm.description}
                  onChange={(e) =>
                    setContestForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Contest description"
                  className="premium-textarea"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-900">Start Date *</Label>
                  <Input
                    type="date"
                    value={contestForm.startDate}
                    onChange={(e) =>
                      setContestForm((prev) => ({
                        ...prev,
                        startDate: e.target.value,
                      }))
                    }
                    className="premium-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-900">End Date *</Label>
                  <Input
                    type="date"
                    value={contestForm.endDate}
                    onChange={(e) =>
                      setContestForm((prev) => ({
                        ...prev,
                        endDate: e.target.value,
                      }))
                    }
                    className="premium-input"
                  />
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-200/80 pt-4">
                <Label className="text-sm font-semibold text-slate-900">Included Tests *</Label>
                <ScrollArea className="h-52 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                  <div className="space-y-3">
                    {tests.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        Create tests first to attach them to a contest
                      </p>
                    ) : (
                      tests.map((test) => (
                        <label
                          key={test.id}
                          className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200/60 hover:border-blue-300/60 hover:bg-blue-50/30 transition-all cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={contestForm.selectedTests.includes(
                              test.id
                            )}
                            onChange={() =>
                              toggleContestTest(
                                test.id
                              )
                            }
                            className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-slate-900">
                              {test.title}
                            </p>

                            <p className="text-xs text-slate-500">
                              {test.company ||
                                "General"}{" "}
                              {test.duration
                                ? `• ${test.duration} min`
                                : ""}
                            </p>
                          </div>
                        </label>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </div>
            </div>

            {/* Dialog Footer */}
            <div className="border-t border-slate-200/80 pt-4 flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setIsContestDialogOpen(false)}
                className="transition-all"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateContest}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg transition-all"
              >
                Create Contest
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {filteredContests.length === 0 ? (
        <Card className="border-dashed border-slate-300/80 bg-gradient-to-br from-slate-50/80 to-blue-50/40">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="rounded-2xl bg-gradient-to-br from-blue-100/40 to-blue-50 p-4 mb-4">
              <Trophy className="h-8 w-8 text-blue-500" />
            </div>
            <p className="text-lg font-semibold text-slate-900">
              No contests found
            </p>
            <p className="text-sm text-slate-600 mt-2">
              Create a contest or adjust your search
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredContests.map((contest) => (
            <Card
              key={contest.id}
              className="border-slate-200/80 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden hover:border-blue-300/80"
            >
              <CardHeader className="bg-gradient-to-r from-slate-50/80 to-blue-50/40 border-b border-slate-200/60">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-blue-500" />
                  <CardTitle className="font-bold text-slate-900">
                    {contest.title}
                  </CardTitle>
                </div>

                <CardDescription className="text-slate-600">
                  {contest.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-4 space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  {new Date(
                    contest.startDate
                  ).toLocaleDateString()}
                  {" - "}
                  {new Date(
                    contest.endDate
                  ).toLocaleDateString()}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <Users className="h-4 w-4 text-blue-600" />
                  {contest.participants?.length ??
                    0}{" "}
                  participants
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
      `}</style>
    </TabsContent>
  );
}