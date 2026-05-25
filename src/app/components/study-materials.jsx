import React, { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { BookOpen, ExternalLink } from "lucide-react";
import { resolveMaterialUrl } from "../lib/materialUrl";

const materialTypeIcons = {
  pdf: "📄",
  video: "🎥",
  article: "📰",
};

export function StudyMaterials({ searchQuery = "" }) {
  const { studyMaterials } = useApp();
  const [selectedCompany, setSelectedCompany] = useState("all");

  const companies = useMemo(
    () => ["all", ...new Set(studyMaterials.map((m) => m.company).filter(Boolean))],
    [studyMaterials],
  );

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredMaterials = studyMaterials.filter((m) => {
    const description = m.description || "";
    const haystack = [m.title, m.company, m.type, description]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const matchesSearch = !normalizedSearch || haystack.includes(normalizedSearch);
    const matchesCompany = selectedCompany === "all" || m.company === selectedCompany;
    return matchesSearch && matchesCompany;
  });

  return (
    <div className="space-y-6 fade-up">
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
            Practice PDFs, videos, and articles shared by your placement team
          </p>
        </div>
      </div>

      {companies.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {companies.map((company) => {
            const isActive = selectedCompany === company;
            return (
              <button
                key={company}
                type="button"
                onClick={() => setSelectedCompany(company)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md hover:shadow-lg"
                    : "border border-slate-200/80 bg-white text-slate-600 hover:border-blue-300/80 hover:text-blue-700"
                }`}
              >
                {company === "all" ? "All Companies" : company}
              </button>
            );
          })}
        </div>
      )}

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
              Try adjusting your search or company filter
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
                <Badge className="w-fit bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 border border-blue-300/50 font-semibold">
                  {materialTypeIcons[material.type] || "📄"}{" "}
                  {(material.type || "pdf").toUpperCase()}
                </Badge>

                <CardTitle className="text-lg font-bold text-slate-900 mt-2">
                  {material.title}
                </CardTitle>

                <CardDescription className="text-sm font-medium text-slate-600">
                  {material.company}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-4">
                <p className="text-sm text-slate-600 mb-4">
                  {material.description || "No description provided."}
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
    </div>
  );
}
