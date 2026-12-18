"use client";

import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  GraduationCap,
  HeartPulse,
  Info,
  Layers,
  Play,
  RotateCcw,
  ScanEye,
  Sparkles,
  Wind,
  XCircle,
} from "lucide-react";
import { ALL_SPECIMENS, BodyRegion, getSpecimenById } from "@/data/insects";
import { InspectorTab, useEntomologyStore } from "@/store/useEntomologyStore";

const REGION_CHIP: Record<BodyRegion, string> = {
  Head: "bg-[#f8ebd7] text-[#8a4d16]",
  Thorax: "bg-[#e5eedb] text-[#3d5620]",
  Abdomen: "bg-[#f6e4e7] text-[#8c3242]",
  Internal: "bg-[#dff0eb] text-[#1c5e4b]",
};

export function AnatomyInspector() {
  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const selectedPartId = useEntomologyStore((s) => s.selectedPartId);
  const hoveredPartId = useEntomologyStore((s) => s.hoveredPartId);
  const explodedView = useEntomologyStore((s) => s.explodedView);
  const xrayOpacity = useEntomologyStore((s) => s.xrayOpacity);
  const activeTab = useEntomologyStore((s) => s.activeInspectorTab);
  const quizState = useEntomologyStore((s) => s.quizState);

  const selectPart = useEntomologyStore((s) => s.selectPart);
  const setHoveredPartId = useEntomologyStore((s) => s.setHoveredPartId);
  const setCameraPreset = useEntomologyStore((s) => s.setCameraPreset);
  const toggleExplodedView = useEntomologyStore((s) => s.toggleExplodedView);
  const setXrayOpacity = useEntomologyStore((s) => s.setXrayOpacity);
  const setActiveTab = useEntomologyStore((s) => s.setActiveInspectorTab);
  const startQuiz = useEntomologyStore((s) => s.startQuiz);
  const endQuiz = useEntomologyStore((s) => s.endQuiz);
  const nextQuizQuestion = useEntomologyStore((s) => s.nextQuizQuestion);
  const setQuizIncludeInternal = useEntomologyStore(
    (s) => s.setQuizIncludeInternal
  );

  const specimen = getSpecimenById(selectedInsectId);
  const specimenIndex =
    ALL_SPECIMENS.findIndex((s) => s.id === specimen.id) + 1;
  const selectedPartIndex = specimen.parts.findIndex(
    (p) => p.id === selectedPartId
  );

  const isXrayActive = xrayOpacity < 0.65;

  const handleNextAnatomyStep = () => {
    if (specimen.parts.length === 0) return;
    const nextIdx =
      selectedPartIndex < 0 || selectedPartIndex + 1 >= specimen.parts.length
        ? 0
        : selectedPartIndex + 1;
    setActiveTab("anatomy");
    selectPart(specimen.parts[nextIdx].id);
  };

  const currentTargetPart =
    quizState.active && !quizState.completed
      ? specimen.parts.find(
          (p) => p.id === quizState.questionPartIds[quizState.currentIndex]
        )
      : null;

  const lastClickedPart = quizState.lastAnswer
    ? specimen.parts.find((p) => p.id === quizState.lastAnswer?.clickedPartId)
    : null;

  const tabs: { id: InspectorTab; label: string; badge?: number }[] = [
    { id: "anatomy", label: "Anatomy", badge: specimen.parts.length },
    { id: "overview", label: "Overview", badge: specimen.lifeCycle.length },
    { id: "quiz", label: "Quiz" },
  ];

  return (
    <div className="flex h-full flex-col rounded-3xl border border-[#e5dfd2] bg-[#faf8f3] text-[#23211b] shadow-xs overflow-hidden">
      {/* Top Editorial Header (Matching Potting Bench Right Card) */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center justify-between text-[10px] font-bold tracking-widest text-[#8c8678] uppercase">
          <span>
            Specimen {String(specimenIndex).padStart(2, "0")} ·{" "}
            {specimen.taxonomy.order}
          </span>
          <span className="font-mono text-[#6e695c]">
            {selectedPartIndex >= 0 ? selectedPartIndex + 1 : 0}/
            {specimen.parts.length}
          </span>
        </div>

        <h2 className="mt-1 text-xl font-bold tracking-tight text-[#23211b]">
          {specimen.commonName}
        </h2>
        <p className="font-serif text-xs italic text-[#5e6e36]">
          {specimen.scientificName} · {specimen.taxonomy.phylum}
        </p>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6b6659]">
          {specimen.ecologicalRole}
        </p>

        {/* 3 Clean White Action Pills Row (Exact Potting Bench Pattern) */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => setCameraPreset("whole")}
            className="flex items-center justify-center gap-1 rounded-xl border border-[#e3ddd0] bg-white px-2 py-1.5 text-[11px] font-semibold text-[#3f3c33] shadow-2xs transition hover:border-[#4a5a2b]/40 hover:text-[#4a5a2b] cursor-pointer"
          >
            <Eye className="h-3 w-3" />
            <span>Whole</span>
          </button>
          <button
            type="button"
            onClick={toggleExplodedView}
            className={`flex items-center justify-center gap-1 rounded-xl border px-2 py-1.5 text-[11px] font-semibold shadow-2xs transition cursor-pointer ${
              explodedView
                ? "border-[#4a5a2b] bg-[#4a5a2b] text-white"
                : "border-[#e3ddd0] bg-white text-[#3f3c33] hover:border-[#4a5a2b]/40"
            }`}
          >
            <Layers className="h-3 w-3" />
            <span>Explode</span>
          </button>
          <button
            type="button"
            onClick={() => setXrayOpacity(isXrayActive ? 1 : 0.28)}
            className={`flex items-center justify-center gap-1 rounded-xl border px-2 py-1.5 text-[11px] font-semibold shadow-2xs transition cursor-pointer ${
              isXrayActive
                ? "border-[#4a5a2b] bg-[#4a5a2b] text-white"
                : "border-[#e3ddd0] bg-white text-[#3f3c33] hover:border-[#4a5a2b]/40"
            }`}
          >
            <ScanEye className="h-3 w-3" />
            <span>X-Ray</span>
          </button>
        </div>

        {/* 3-Tab Segmented Control (Matching Steps | Tools | Summary) */}
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-[#ece7db] p-1">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-white text-[#23211b] shadow-2xs"
                    : "text-[#6e695c] hover:text-[#23211b]"
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[9px] font-bold ${
                      active
                        ? "bg-[#4a5a2b] text-white"
                        : "bg-[#ded8ca] text-[#6e695c]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 pb-3">
        {/* ================= ANATOMY CHECKLIST TAB ================= */}
        {activeTab === "anatomy" && (
          <div className="space-y-1.5">
            {specimen.parts.map((part, idx) => {
              const isSelected = part.id === selectedPartId;
              const isHovered = part.id === hoveredPartId;
              return (
                <div
                  key={part.id}
                  className={`rounded-2xl border transition-all ${
                    isSelected
                      ? "border-[#e0d8c8] bg-white p-3.5 shadow-sm"
                      : isHovered
                        ? "border-[#d8d0be] bg-white/80"
                        : "border-transparent bg-transparent hover:bg-white/65"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectPart(isSelected ? null : part.id)}
                    onMouseEnter={() => setHoveredPartId(part.id)}
                    onMouseLeave={() => setHoveredPartId(null)}
                    className={`flex w-full items-center justify-between gap-2.5 text-left cursor-pointer ${
                      isSelected ? "" : "px-2 py-2"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold transition ${
                          isSelected
                            ? "bg-[#4a5a2b] text-white"
                            : "bg-[#e7e2d5] text-[#5e594d]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`truncate text-xs ${
                            isSelected
                              ? "font-bold text-[#23211b]"
                              : "font-medium text-[#3b3830]"
                          }`}
                        >
                          {part.name}
                        </p>
                        {!isSelected && (
                          <p className="truncate font-serif text-[10px] italic text-[#8a8475]">
                            {part.scientificTerm}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-semibold ${
                        REGION_CHIP[part.region]
                      }`}
                    >
                      {part.region}
                    </span>
                  </button>

                  {/* Expanded Inline Card (Exact Potting Bench Active Step Pattern!) */}
                  {isSelected && (
                    <div className="mt-2.5 space-y-2.5 border-t border-[#f0ece1] pt-2.5 pl-8">
                      <p className="font-serif text-xs italic text-[#4a5a2b]">
                        {part.scientificTerm}
                      </p>
                      <p className="text-xs leading-relaxed text-[#4b473e]">
                        {part.summary}
                      </p>
                      <p className="text-[11px] leading-relaxed text-[#6b6659]">
                        <strong className="text-[#23211b]">Function:</strong>{" "}
                        {part.physiologicalFunction}
                      </p>
                      <div className="rounded-xl bg-[#fdf3e7] px-2.5 py-2 text-[11px] leading-relaxed text-[#7c3e12]">
                        <span className="mb-0.5 flex items-center gap-1 font-bold uppercase tracking-wider text-[9px] text-[#b55a1c]">
                          <Info className="h-3 w-3" />
                          Exam Note
                        </span>
                        {part.examNotes}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ================= OVERVIEW TAB ================= */}
        {activeTab === "overview" && (
          <div className="space-y-4 pt-1">
            {/* Systems Summary */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl border border-[#e6e0d3] bg-white p-2.5">
                <span className="block text-[9px] font-bold tracking-wider text-[#8c8678] uppercase">
                  Symmetry
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-[#23211b]">
                  {specimen.symmetry}
                </span>
              </div>
              <div className="rounded-2xl border border-[#e6e0d3] bg-white p-2.5">
                <span className="block text-[9px] font-bold tracking-wider text-[#8c8678] uppercase">
                  Body Length
                </span>
                <span className="mt-0.5 block font-mono text-xs font-semibold text-[#23211b]">
                  {specimen.averageLengthMm}
                </span>
              </div>
              <div className="col-span-2 rounded-2xl border border-[#e6e0d3] bg-white p-2.5">
                <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#a64234] uppercase">
                  <HeartPulse className="h-3 w-3" />
                  Circulation
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-[#23211b]">
                  {specimen.circulatorySystem}
                </span>
              </div>
              <div className="col-span-2 rounded-2xl border border-[#e6e0d3] bg-white p-2.5">
                <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#4a5a2b] uppercase">
                  <Wind className="h-3 w-3" />
                  Respiration
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-[#23211b]">
                  {specimen.respiratorySystem}
                </span>
              </div>
            </div>

            {/* Taxonomy Table */}
            <div className="overflow-hidden rounded-2xl border border-[#e6e0d3] bg-white">
              <table className="w-full text-left text-xs">
                <tbody className="divide-y divide-[#f2eee4]">
                  {(
                    [
                      ["Kingdom", specimen.taxonomy.kingdom],
                      ["Phylum", specimen.taxonomy.phylum],
                      ["Class", specimen.taxonomy.class],
                      ["Order", specimen.taxonomy.order],
                      ["Family", specimen.taxonomy.family],
                      ["Genus", specimen.taxonomy.genus],
                      ["Species", specimen.taxonomy.species],
                    ] as const
                  ).map(([rank, val]) => (
                    <tr key={rank}>
                      <td className="w-24 bg-[#f7f4ec] px-3 py-1.5 font-mono text-[10px] text-[#7a7467]">
                        {rank}
                      </td>
                      <td
                        className={`px-3 py-1.5 text-[#23211b] ${
                          rank === "Genus" || rank === "Species"
                            ? "font-serif italic text-[#4a5a2b]"
                            : "font-medium"
                        }`}
                      >
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Diagnostic Traits */}
            <div className="space-y-1.5">
              <h3 className="px-1 text-[10px] font-bold tracking-widest text-[#8c8678] uppercase">
                Key Diagnostic Traits
              </h3>
              {specimen.diagnosticTraits.map((trait, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 rounded-xl border border-[#e6e0d3] bg-white px-3 py-2 text-xs leading-relaxed text-[#4b473e]"
                >
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c96722]" />
                  <span>{trait}</span>
                </div>
              ))}
            </div>

            {/* Life Cycle */}
            <div className="space-y-2">
              <h3 className="px-1 text-[10px] font-bold tracking-widest text-[#8c8678] uppercase">
                Life Cycle ({specimen.metamorphosis})
              </h3>
              {specimen.lifeCycle.map((stage, idx) => (
                <div
                  key={stage.stage}
                  className="rounded-2xl border border-[#e6e0d3] bg-white p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#23211b]">
                      {idx + 1}. {stage.stage}
                    </span>
                    <span className="rounded-full bg-[#f5ebd9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#8c4b14]">
                      {stage.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#6b6659]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= QUIZ MODE TAB ================= */}
        {activeTab === "quiz" && (
          <div className="space-y-3 pt-1">
            {!quizState.active ? (
              <div className="rounded-2xl border border-[#e6e0d3] bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8efd9] text-[#4a5a2b]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[#23211b]">
                  3D Practical Lab Exam
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6b6659]">
                  Labels will hide on the bench. Click directly on the 3D{" "}
                  <strong className="text-[#23211b]">
                    {specimen.commonName}
                  </strong>{" "}
                  to identify each requested anatomical structure.
                </p>

                {specimen.category !== "Cellular" && (
                  <label className="mt-3.5 flex cursor-pointer items-center justify-between rounded-xl border border-[#e6e0d3] bg-[#faf8f3] px-3 py-2">
                    <div>
                      <span className="block text-xs font-semibold text-[#23211b]">
                        Include Internal Anatomy
                      </span>
                      <span className="block text-[10px] text-[#7a7467]">
                        Auto-enables X-Ray cutaway
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={quizState.includeInternal}
                      onChange={(e) => setQuizIncludeInternal(e.target.checked)}
                      className="h-4 w-4 accent-[#4a5a2b]"
                    />
                  </label>
                )}
              </div>
            ) : quizState.completed ? (
              <div className="rounded-2xl border border-[#e6e0d3] bg-white p-5 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e8efd9] text-[#4a5a2b]">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#23211b]">
                  Exam Complete!
                </h3>
                <div className="my-3 rounded-2xl bg-[#faf8f3] py-3">
                  <div className="font-mono text-3xl font-bold text-[#4a5a2b]">
                    {Math.round(
                      (quizState.score /
                        Math.max(1, quizState.questionPartIds.length)) *
                        100
                    )}
                    %
                  </div>
                  <p className="mt-0.5 text-xs text-[#6b6659]">
                    {quizState.score} of {quizState.questionPartIds.length}{" "}
                    identified correctly
                  </p>
                </div>
                <button
                  type="button"
                  onClick={endQuiz}
                  className="text-xs font-semibold text-[#6b6659] underline hover:text-[#23211b] cursor-pointer"
                >
                  Exit Practical Mode
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#7a7467]">
                    Question {quizState.currentIndex + 1} /{" "}
                    {quizState.questionPartIds.length}
                  </span>
                  <span className="rounded-full bg-[#e8efd9] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4a5a2b]">
                    Score {quizState.score}/{quizState.attempts}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e6e0d3]">
                  <div
                    className="h-full rounded-full bg-[#4a5a2b] transition-all duration-300"
                    style={{
                      width: `${
                        ((quizState.currentIndex +
                          (quizState.lastAnswer ? 1 : 0)) /
                          Math.max(1, quizState.questionPartIds.length)) *
                        100
                      }%`,
                    }}
                  />
                </div>

                {currentTargetPart && (
                  <div className="rounded-2xl border border-[#e6e0d3] bg-white p-4">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                        REGION_CHIP[currentTargetPart.region]
                      }`}
                    >
                      {currentTargetPart.region}
                    </span>
                    <p className="mt-2 text-xs text-[#6b6659]">
                      Locate on the 3D bench:
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[#23211b]">
                      {currentTargetPart.name}
                    </p>
                    <p className="font-serif text-xs italic text-[#4a5a2b]">
                      {currentTargetPart.scientificTerm}
                    </p>
                  </div>
                )}

                {quizState.lastAnswer && currentTargetPart ? (
                  <div
                    className={`rounded-2xl border p-3.5 ${
                      quizState.lastAnswer.correct
                        ? "border-[#b9cfa0] bg-[#eef5e6]"
                        : "border-[#e7b9b2] bg-[#fdf0ee]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {quizState.lastAnswer.correct ? (
                        <CheckCircle2 className="h-4 w-4 text-[#4a5a2b]" />
                      ) : (
                        <XCircle className="h-4 w-4 text-[#a8382b]" />
                      )}
                      <span
                        className={`text-xs font-bold ${
                          quizState.lastAnswer.correct
                            ? "text-[#36441e]"
                            : "text-[#8c281c]"
                        }`}
                      >
                        {quizState.lastAnswer.correct
                          ? "Correct!"
                          : `You clicked ${lastClickedPart?.name ?? "another part"}`}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4b473e]">
                      {currentTargetPart.summary}
                    </p>
                  </div>
                ) : (
                  <p className="text-center text-[11px] text-[#8c8678]">
                    Orbit or zoom the specimen and click directly on the part.
                  </p>
                )}

                <button
                  type="button"
                  onClick={endQuiz}
                  className="w-full rounded-xl border border-[#e3ddd0] bg-white py-1.5 text-[11px] font-medium text-[#6b6659] hover:text-[#23211b] cursor-pointer"
                >
                  End Quiz
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Signature Terracotta Clay Primary Action Button + Companion Reset Square */}
      <div className="flex items-center gap-2 border-t border-[#ece7db] bg-[#faf8f3] p-4">
        {activeTab === "quiz" ? (
          !quizState.active || quizState.completed ? (
            <button
              type="button"
              onClick={() => startQuiz(quizState.includeInternal)}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#cc6822] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#b55a1a] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>
                {quizState.completed
                  ? "Retake Practical Exam"
                  : "Start Practical Exam"}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={nextQuizQuestion}
              disabled={!quizState.lastAnswer}
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold shadow-sm transition ${
                quizState.lastAnswer
                  ? "cursor-pointer bg-[#cc6822] text-white hover:bg-[#b55a1a]"
                  : "cursor-not-allowed bg-[#e6dfd1] text-[#9b9586]"
              }`}
            >
              <span>
                {quizState.currentIndex + 1 >= quizState.questionPartIds.length
                  ? "View Final Score"
                  : "Next Structure"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )
        ) : (
          <button
            type="button"
            onClick={handleNextAnatomyStep}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#cc6822] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#b55a1a] cursor-pointer"
          >
            <span>
              {selectedPartIndex >= 0
                ? "Next Anatomy Structure"
                : "Start Guided Anatomy Tour"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setCameraPreset("whole")}
          title="Reset camera to whole specimen"
          className="flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-2xl border border-[#e3ddd0] bg-white text-[#5e594d] shadow-2xs transition hover:border-[#4a5a2b]/50 hover:text-[#23211b] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
