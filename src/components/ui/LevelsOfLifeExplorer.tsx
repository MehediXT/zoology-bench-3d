"use client";

import { useState } from "react";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Globe,
  Layers,
  Microscope,
  Sparkles,
} from "lucide-react";
import {
  getSpecimenById,
  LEVELS_OF_LIFE,
  PHYLA_COMPARISON,
} from "@/data/insects";
import { useEntomologyStore } from "@/store/useEntomologyStore";
import {
  getPhylumLabel,
  getSpecimenName,
  LEVEL_NAMES_BN,
  PHYLUM_BN,
  UI_TEXT,
} from "@/lib/i18n";

export function LevelsOfLifeExplorer() {
  const [selectedLevel, setSelectedLevel] = useState(LEVELS_OF_LIFE[2]);
  const language = useEntomologyStore((s) => s.language);
  const openSpecimenInLab = useEntomologyStore((s) => s.openSpecimenInLab);
  const t = UI_TEXT[language];

  const linkedSpecimen = selectedLevel.linkedSpecimenId
    ? getSpecimenById(selectedLevel.linkedSpecimenId)
    : null;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#f1ede4] text-[#23211b] lg:flex-row">
      {/* Left Scale Ladder (12 Levels from Atoms to Biosphere) */}
      <div className="flex shrink-0 flex-col border-b border-[#e5dfd2] bg-[#faf8f3] lg:w-[400px] lg:border-r lg:border-b-0 xl:w-[440px]">
        <div className="border-b border-[#e6dfd1] bg-gradient-to-b from-white/60 to-transparent px-5 py-4">
          <div className="flex items-center gap-2 text-[#415225]">
            <Layers className="h-4 w-4" />
            <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
              {t.levelsKicker}
            </span>
          </div>
          <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#1f1c16]">
            {t.levelsTitle}
          </h2>
          <p className="mt-0.5 text-xs text-[#666052]">{t.levelsSubtitle}</p>
        </div>

        <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
          {LEVELS_OF_LIFE.map((lvl) => {
            const active = lvl.id === selectedLevel.id;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`group flex w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#4a5a2b] bg-[#4e5e2e] text-white shadow-sm"
                    : "border-[#e6e0d3] bg-white text-[#23211b] hover:border-[#cfc7b6]"
                }`}
              >
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-xs"
                  style={{
                    backgroundColor: active ? "rgba(255,255,255,0.2)" : lvl.color,
                  }}
                >
                  L{lvl.level}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-bold">
                      {language === "bn"
                        ? (LEVEL_NAMES_BN[lvl.level]?.name ?? lvl.name)
                        : lvl.name}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[10px] ${
                        active ? "text-[#dbe4c8]" : "text-[#8c8678]"
                      }`}
                    >
                      {lvl.scaleMeters}
                    </span>
                  </div>
                  <p
                    className={`truncate text-[11px] ${
                      active ? "text-[#e5ebd7]" : "text-[#6e695c]"
                    }`}
                  >
                    {language === "bn"
                      ? (LEVEL_NAMES_BN[lvl.level]?.domain ??
                        lvl.scientificDomain)
                      : lvl.scientificDomain}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Deep-Dive Natural History Panel */}
      <div className="flex-1 overflow-y-auto p-5 lg:p-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {selectedLevel.level <= 3 ? (
                  <Atom className="h-4 w-4 text-teal-700" />
                ) : (
                  <Globe className="h-4 w-4 text-emerald-700" />
                )}
                <span className="font-mono text-xs font-semibold tracking-wider text-stone-500 uppercase">
                  Level {selectedLevel.level} of 12 ·{" "}
                  {selectedLevel.scientificDomain}
                </span>
              </div>
              <span
                className="rounded-full px-3 py-0.5 font-mono text-xs font-bold text-white shadow-2xs"
                style={{ backgroundColor: selectedLevel.color }}
              >
                {selectedLevel.scaleLabel} ({selectedLevel.scaleMeters})
              </span>
            </div>

            <h3 className="mt-3 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              {selectedLevel.name}
            </h3>

            {/* Interactive Scale Ribbon */}
            <div className="mt-4 flex items-center gap-1">
              {LEVELS_OF_LIFE.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  title={`L${item.level}: ${item.name}`}
                  onClick={() => setSelectedLevel(item)}
                  className="h-2.5 flex-1 rounded-full transition-all cursor-pointer hover:opacity-100"
                  style={{
                    backgroundColor: item.color,
                    opacity: item.level === selectedLevel.level ? 1 : 0.25,
                    transform:
                      item.level === selectedLevel.level
                        ? "scaleY(1.35)"
                        : "none",
                  }}
                />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-stone-400">
              <span>10⁻¹⁰ m (Atoms)</span>
              <span>10⁻⁵ m (Cells)</span>
              <span>10⁰ m (Organisms)</span>
              <span>10⁷ m (Biosphere)</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-stone-700">
              {selectedLevel.summary}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-800 uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                Zoological Case Study
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                {selectedLevel.zoologyExample}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-teal-800 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Core Biological Processes
              </div>
              <ul className="mt-2.5 space-y-2">
                {selectedLevel.keyProcesses.map((proc, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-stone-600"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: selectedLevel.color }}
                    />
                    <span>{proc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-300/80 bg-amber-50 p-5">
            <h4 className="font-mono text-xs font-bold tracking-wider text-amber-900 uppercase">
              High-Yield Zoology Exam Concept
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
              {selectedLevel.examTakeaway}
            </p>
          </div>

          {linkedSpecimen && (
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-700/30 bg-emerald-50/70 p-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-800 uppercase">
                  <Microscope className="h-4 w-4" />
                  Connected 3D Natural Specimen
                </div>
                <h4 className="mt-1 font-serif text-lg font-bold text-stone-900">
                  {getSpecimenName(linkedSpecimen, language)}{" "}
                  <span className="text-sm font-normal italic text-stone-600">
                    ({linkedSpecimen.scientificName})
                  </span>
                </h4>
                <p className="mt-0.5 text-xs text-stone-600">
                  {getPhylumLabel(linkedSpecimen.taxonomy.phylum, language)} ·{" "}
                  {linkedSpecimen.taxonomy.class} ·{" "}
                  {linkedSpecimen.parts.length} interactive 3D structures
                </p>
              </div>
              <button
                type="button"
                onClick={() => openSpecimenInLab(linkedSpecimen.id)}
                className="flex shrink-0 items-center gap-2 rounded-2xl bg-[#cc6822] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#b55a1a] cursor-pointer"
              >
                <span>{t.openOnBench}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Complete 9 Major Animal Phyla Across the Levels of Organization */}
          <div className="rounded-2xl border border-[#e5dfd2] bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#4a5a2b] uppercase">
                  Kingdom Animalia · Grades of Organization
                </span>
                <h4 className="mt-0.5 text-base font-bold text-[#23211b]">
                  {t.phylaTableTitle}
                </h4>
              </div>
              <span className="rounded-full bg-[#eef4e4] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#4a5a2b]">
                9 Phyla · All 3D Ready
              </span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#ece7db] bg-[#f7f4ec] font-mono text-[10px] font-bold tracking-wider text-[#6e695c] uppercase">
                    <th className="px-3 py-2.5">No.</th>
                    <th className="px-3 py-2.5">Phylum &amp; Grade</th>
                    <th className="px-3 py-2.5">Key Identifying Characteristics</th>
                    <th className="px-3 py-2.5">Examples</th>
                    <th className="px-3 py-2.5 text-right">3D View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2eee4]">
                  {PHYLA_COMPARISON.map((row) => (
                    <tr key={row.phylum} className="hover:bg-[#faf8f3]">
                      <td className="px-3 py-2.5 align-top font-mono font-bold text-[#8c8678]">
                        {String(row.no).padStart(2, "0")}
                      </td>
                      <td className="px-3 py-2.5 align-top">
                        <div className="font-bold text-[#23211b]">
                          {language === "bn"
                            ? (PHYLUM_BN[row.phylum]?.name ?? row.phylum)
                            : row.phylum}
                        </div>
                        <span className="mt-0.5 inline-block rounded bg-[#eef4e4] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#4a5a2b]">
                          {row.gradeOfOrganization}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top leading-relaxed text-[#4b473e]">
                        {language === "bn"
                          ? (PHYLUM_BN[row.phylum]?.traits ??
                            row.keyIdentifyingCharacteristics)
                          : row.keyIdentifyingCharacteristics}
                      </td>
                      <td className="px-3 py-2.5 align-top font-serif text-[11px] italic text-[#5e594d]">
                        {language === "bn"
                          ? (PHYLUM_BN[row.phylum]?.examples ??
                            row.commonExamples)
                          : row.commonExamples}
                      </td>
                      <td className="px-3 py-2.5 text-right align-top">
                        {row.featuredSpecimenId && (
                          <button
                            type="button"
                            onClick={() =>
                              openSpecimenInLab(row.featuredSpecimenId!)
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-[#4a5a2b] px-2.5 py-1 text-[10px] font-semibold text-white transition hover:bg-[#3b4922] cursor-pointer"
                          >
                            <span>3D</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
