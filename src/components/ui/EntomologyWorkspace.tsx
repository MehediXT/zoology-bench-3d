"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Columns2,
  GitBranch,
  GraduationCap,
  Languages,
  Layers,
  Leaf,
  Microscope,
  Upload,
  X,
} from "lucide-react";
import { ALL_SPECIMENS, getSpecimenById } from "@/data/insects";
import { getSpecimenName, UI_TEXT } from "@/lib/i18n";
import { ViewportCanvas } from "@/components/canvas/ViewportCanvas";
import { SpecimenCatalog } from "@/components/ui/SpecimenCatalog";
import { ViewportHud } from "@/components/ui/ViewportHud";
import { AnatomyInspector } from "@/components/ui/AnatomyInspector";
import { LevelsOfLifeExplorer } from "@/components/ui/LevelsOfLifeExplorer";
import { PhylogenyExplorer } from "@/components/ui/PhylogenyExplorer";
import { CompareStudio } from "@/components/ui/CompareStudio";
import { MicroscopeModal } from "@/components/ui/MicroscopeModal";
import {
  useEntomologyStore,
  WorkspaceMode,
} from "@/store/useEntomologyStore";

export function EntomologyWorkspace() {
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const language = useEntomologyStore((s) => s.language);
  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const workspaceMode = useEntomologyStore((s) => s.workspaceMode);
  const activeInspectorTab = useEntomologyStore((s) => s.activeInspectorTab);
  const studiedPartIds = useEntomologyStore((s) => s.studiedPartIds);
  const customGlbName = useEntomologyStore((s) => s.customGlbName);

  const hydrateMastery = useEntomologyStore((s) => s.hydrateMastery);
  const toggleLanguage = useEntomologyStore((s) => s.toggleLanguage);
  const setWorkspaceMode = useEntomologyStore((s) => s.setWorkspaceMode);
  const setActiveInspectorTab = useEntomologyStore(
    (s) => s.setActiveInspectorTab
  );
  const setCustomGlb = useEntomologyStore((s) => s.setCustomGlb);

  useEffect(() => {
    hydrateMastery();
  }, [hydrateMastery]);

  const specimen = getSpecimenById(selectedInsectId);
  const t = UI_TEXT[language];
  const specimenTitle = getSpecimenName(specimen, language);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleGlbUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setWorkspaceMode("lab");
    setCustomGlb(blobUrl, file.name);
    e.target.value = "";
  };

  const navItems: {
    id: string;
    label: string;
    icon: React.ReactNode;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      id: "bench",
      label: t.navWorkbench,
      icon: <Microscope className="h-3.5 w-3.5" />,
      active: workspaceMode === "lab" && activeInspectorTab !== "quiz",
      onClick: () => {
        setWorkspaceMode("lab");
        if (activeInspectorTab === "quiz") setActiveInspectorTab("anatomy");
      },
    },
    {
      id: "compare",
      label: t.navCompare,
      icon: <Columns2 className="h-3.5 w-3.5" />,
      active: workspaceMode === "compare",
      onClick: () => setWorkspaceMode("compare"),
    },
    {
      id: "levels",
      label: t.navLevels,
      icon: <Layers className="h-3.5 w-3.5" />,
      active: workspaceMode === "levels",
      onClick: () => setWorkspaceMode("levels"),
    },
    {
      id: "phylogeny",
      label: t.navPhylogeny,
      icon: <GitBranch className="h-3.5 w-3.5" />,
      active: workspaceMode === "phylogeny",
      onClick: () => setWorkspaceMode("phylogeny"),
    },
    {
      id: "quiz",
      label: t.navQuiz,
      icon: <GraduationCap className="h-3.5 w-3.5" />,
      active: workspaceMode === "lab" && activeInspectorTab === "quiz",
      onClick: () => {
        setWorkspaceMode("lab");
        setActiveInspectorTab("quiz");
        setMobileInspectorOpen(true);
      },
    },
  ];

  // Keep WorkspaceMode imported & typed cleanly
  const _modeCheck: WorkspaceMode = workspaceMode;
  void _modeCheck;

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f1ede4] p-2.5 text-[#23211b] sm:p-3.5">
      <input
        ref={fileInputRef}
        type="file"
        accept=".glb,.gltf"
        onChange={handleGlbUpload}
        className="hidden"
      />

      {/* Airy Top Navigation Header (Exact Potting Bench Style) */}
      <header className="mb-2.5 flex shrink-0 items-center justify-between gap-2 px-1">
        {/* Left Brand + Subtle Divider + Active Species */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4a5a2b] text-white shadow-2xs">
              <Leaf className="h-4 w-4" />
            </div>
            <span className="text-sm font-extrabold tracking-tight text-[#23211b]">
              {t.brand}
            </span>
          </div>
          <span className="hidden h-4 w-px bg-[#d6cfc0] xl:block" />
          <span className="hidden font-serif text-xs italic text-[#6e695c] xl:block">
            {customGlbName
              ? `Custom Model: ${customGlbName}`
              : `${specimenTitle} (${specimen.scientificName})`}
          </span>
        </div>

        {/* Center Floating Pill Nav */}
        <nav className="flex items-center gap-1 rounded-full border border-[#e3ddd0] bg-[#faf8f3] p-1 shadow-2xs">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                item.active
                  ? "bg-[#4a5a2b] text-white shadow-2xs"
                  : "text-[#5e594d] hover:bg-[#efeae0] hover:text-[#23211b]"
              }`}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Language Toggle + Custom .glb Upload + Mastery Counter + Mobile Study Trigger */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleLanguage}
            title="Switch between English and Bangla (বাংলা)"
            className="flex items-center gap-1 rounded-full border border-[#dfd8c8] bg-[#faf8f3] px-2.5 py-1 text-[11px] font-bold text-[#23211b] shadow-2xs transition hover:border-[#4a5a2b] cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[#4a5a2b]" />
            <span className={language === "en" ? "text-[#4a5a2b]" : "text-[#8c8678]"}>
              EN
            </span>
            <span className="text-[#cfc7b6]">/</span>
            <span className={language === "bn" ? "text-[#cc6822]" : "text-[#8c8678]"}>
              বাংলা
            </span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Import a custom 3D .glb specimen onto the cork bench"
            className="hidden items-center gap-1.5 rounded-full border border-[#e3ddd0] bg-[#faf8f3] px-3 py-1 text-[11px] font-semibold text-[#3f3c33] shadow-2xs transition hover:border-[#4a5a2b] hover:text-[#4a5a2b] cursor-pointer md:flex"
          >
            <Upload className="h-3 w-3 text-[#cc6822]" />
            <span>{t.importGlb}</span>
          </button>

          <div
            title={`${studiedPartIds.length} anatomical structures studied across ${ALL_SPECIMENS.length} species`}
            className="hidden items-center gap-1.5 rounded-full border border-[#e3ddd0] bg-[#faf8f3] px-3 py-1 text-[11px] font-semibold text-[#4a5a2b] shadow-2xs lg:flex"
          >
            <Award className="h-3.5 w-3.5 text-[#cc6822]" />
            <span className="font-mono">{studiedPartIds.length}</span>
            <span className="text-[#6e695c]">{t.studied}</span>
          </div>

          {workspaceMode === "lab" && (
            <button
              type="button"
              onClick={() => setMobileInspectorOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full border border-[#e3ddd0] bg-[#faf8f3] px-3 py-1.5 text-xs font-semibold text-[#23211b] shadow-2xs cursor-pointer lg:hidden"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#4a5a2b]" />
              <span>{t.studyGuide}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Workspace */}
      <main className="relative flex min-h-0 flex-1 gap-3.5 overflow-hidden">
        {workspaceMode === "compare" ? (
          <div className="h-full w-full overflow-hidden">
            <CompareStudio />
          </div>
        ) : workspaceMode === "levels" ? (
          <div className="h-full w-full overflow-hidden rounded-3xl border border-[#e5dfd2] shadow-xs">
            <LevelsOfLifeExplorer />
          </div>
        ) : workspaceMode === "phylogeny" ? (
          <div className="h-full w-full overflow-hidden rounded-3xl border border-[#e5dfd2] shadow-xs">
            <PhylogenyExplorer />
          </div>
        ) : (
          <>
            {/* Left Main Column: Framed 3D Naturalist Bench + Bottom Specimen Strip */}
            <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2.5">
              {/* Framed Rounded 3D Viewport */}
              <section className="relative min-h-0 flex-1 overflow-hidden rounded-3xl border border-[#e2dcd0] bg-[#eae3d5] shadow-xs">
                <ViewportCanvas />
                <ViewportHud />
              </section>

              {/* Bottom Horizontal Specimen Carousel */}
              <section className="shrink-0">
                <SpecimenCatalog />
              </section>
            </div>

            {/* Right Column: Potting-Bench Editorial Study & Anatomy Card */}
            <aside className="hidden w-[345px] shrink-0 lg:block xl:w-[375px]">
              <AnatomyInspector />
            </aside>

            {/* Mobile Inspector Bottom Sheet */}
            {mobileInspectorOpen && (
              <div className="fixed inset-x-0 bottom-0 z-40 flex h-[76vh] flex-col rounded-t-3xl border-t border-[#d8d0c0] bg-[#faf8f3] p-2 shadow-2xl lg:hidden">
                <div className="mb-1 flex items-center justify-between px-3 py-1">
                  <span className="text-xs font-bold text-[#4a5a2b]">
                    Specimen Guide &amp; Quiz
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileInspectorOpen(false)}
                    aria-label="Close study guide"
                    className="rounded-full p-1 text-[#6e695c] hover:bg-[#ece7db] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="min-h-0 flex-1">
                  <AnatomyInspector />
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Compound Light Microscope Modal */}
      <MicroscopeModal />
    </div>
  );
}
