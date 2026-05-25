import React from "react";
import { TabsContent } from "../ui/tabs";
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
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

import { Plus, Trash2, BookOpen, ExternalLink } from "lucide-react";
import { resolveMaterialUrl } from "../../lib/materialUrl";

export default function StudyMaterialManagement({
  filteredMaterials,
  isMaterialDialogOpen,
  setIsMaterialDialogOpen,
  materialForm,
  setMaterialForm,
  handleCreateMaterial,
  deleteStudyMaterial,
}) {
  const materialTypeIcons = {
    pdf: "📄",
    video: "🎥",
    article: "📰",
  };

  return (
    <TabsContent value="materials" className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              Study Materials
            </h2>
          </div>
          <p className="text-sm text-slate-600 ml-11">
            Curate practice PDFs, videos, and articles for students
          </p>
        </div>

        <Dialog
          open={isMaterialDialogOpen}
          onOpenChange={setIsMaterialDialogOpen}
        >
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300">
              <Plus className="h-4 w-4" />
              Add Material
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-2xl">
            <DialogHeader className="border-b border-slate-200/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                  <Plus className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <DialogTitle className="text-2xl">Add Study Material</DialogTitle>
                  <DialogDescription className="mt-1">
                    Upload a learning resource for students
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">Title *</Label>
                <Input
                  value={materialForm.title}
                  onChange={(e) =>
                    setMaterialForm((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  placeholder="Material title"
                  className="premium-input"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">Company *</Label>
                <Input
                  value={materialForm.company}
                  onChange={(e) =>
                    setMaterialForm((prev) => ({
                      ...prev,
                      company: e.target.value,
                    }))
                  }
                  placeholder="Company name"
                  className="premium-input"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">Type *</Label>
                <Select
                  value={materialForm.type}
                  onValueChange={(value) =>
                    setMaterialForm((prev) => ({
                      ...prev,
                      type: value,
                    }))
                  }
                >
                  <SelectTrigger className="premium-select">
                    <SelectValue placeholder="Choose material type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">📄 PDF</SelectItem>
                    <SelectItem value="video">🎥 Video</SelectItem>
                    <SelectItem value="article">📰 Article</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">
                  Upload file (PDF, video, or article)
                </Label>
                <Input
                  type="file"
                  accept=".pdf,.mp4,.webm,.txt,.html,.htm"
                  className="premium-input"
                  onChange={(e) =>
                    setMaterialForm((prev) => ({
                      ...prev,
                      file: e.target.files?.[0] || null,
                    }))
                  }
                />
                {materialForm.file && (
                  <p className="text-xs text-slate-600">Selected: {materialForm.file.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">
                  Or paste a resource URL
                </Label>
                <Input
                  value={materialForm.url}
                  onChange={(e) =>
                    setMaterialForm((prev) => ({
                      ...prev,
                      url: e.target.value,
                    }))
                  }
                  placeholder="https://example.com/resource.pdf"
                  className="premium-input"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-900">Description</Label>
                <Textarea
                  value={materialForm.description}
                  onChange={(e) =>
                    setMaterialForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Description"
                  className="premium-textarea"
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-200/80">
                <Button
                  variant="outline"
                  onClick={() => setIsMaterialDialogOpen(false)}
                  className="transition-all"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateMaterial}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg transition-all"
                >
                  Add Material
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {filteredMaterials.length === 0 ? (
        <Card className="border-dashed border-slate-300/80 bg-gradient-to-br from-slate-50/80 to-blue-50/40">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="rounded-2xl bg-gradient-to-br from-blue-100/40 to-blue-50 p-4 mb-4">
              <BookOpen className="h-8 w-8 text-blue-500" />
            </div>
            <p className="text-lg font-semibold text-slate-900">
              No study materials found
            </p>
            <p className="text-sm text-slate-600 mt-2">
              Add a resource or adjust your search
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMaterials.map((material) => (
            <Card
              key={material.id}
              className="border-slate-200/80 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden hover:border-blue-300/80"
            >
              <CardHeader className="pb-3 bg-gradient-to-r from-slate-50/80 to-blue-50/40 border-b border-slate-200/60">
                <div className="flex items-start justify-between gap-3">
                  <Badge className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 border border-blue-300/50 font-semibold">
                    {materialTypeIcons[material.type]} {material.type.toUpperCase()}
                  </Badge>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50/80 transition-all"
                    onClick={() =>
                      deleteStudyMaterial(material.id)
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <CardTitle className="text-lg font-bold text-slate-900 mt-2">
                  {material.title}
                </CardTitle>

                <CardDescription className="text-sm font-medium text-slate-600">
                  {material.company}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-4">
                <p className="text-sm text-slate-600 mb-4">
                  {material.description}
                </p>

                {resolveMaterialUrl(material.url) ? (
                  <a
                    href={resolveMaterialUrl(material.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Resource
                  </a>
                ) : (
                  <p className="text-xs text-slate-500">No file or URL attached</p>
                )}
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