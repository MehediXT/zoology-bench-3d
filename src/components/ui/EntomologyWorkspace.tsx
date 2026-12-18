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
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-transparent p-2.5 text-[#211e18] sm:p-3.5">
      <input
        ref={fileInputRef}
        type="file"
        accept=".glb,.gltf"
        onChange={handleGlbUpload}
        className="hidden"
      />

      {/* Museum Editorial Top Navigation Header */}
      <header className="mb-2.5 flex shrink-0 items-center justify-between gap-2 px-1">
        {/* Left Brand + Subtle Divider + Active Species */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#4b5e2a] to-[#34431b] text-[#f9f6ee] shadow-sm ring-1 ring-[#2b3716]/30">
              <Leaf className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-[15px] font-semibold tracking-tight text-[#211e18]">
                {t.brand}
              </span>
              <span className="hidden font-mono text-[9px] font-semibold tracking-widest text-[#7f7868] uppercase sm:block">
                Natural History 3D Atlas
              </span>
            </div>
          </div>
          <span className="hidden h-5 w-px bg-[#d6cec0] xl:block" />
          <span className="hidden font-serif text-[13px] italic text-[#5e584b] xl:block">
            {customGlbName
              ? `Custom Model: ${customGlbName}`
              : `${specimenTitle} — ${specimen.scientificName}`}
          </span>
        </div>

        {/* Center Floating Pill Nav */}
        <nav className="archival-card flex items-center gap-1 rounded-full p-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                item.active
                  ? "bg-gradient-to-b from-[#495b29] to-[#3a4a1f] text-[#fbf9f3] shadow-xs"
                  : "text-[#5a5448] hover:bg-[#efe9dc] hover:text-[#211e18]"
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
            className="archival-card flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold text-[#211e18] transition hover:border-[#415225] cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[#415225]" />
            <span className={language === "en" ? "text-[#3d4f20]" : "text-[#8e8777]"}>
              EN
            </span>
            <span className="text-[#cfc6b4]">/</span>
            <span className={language === "bn" ? "text-[#bd5d1d]" : "text-[#8e8777]"}>
              বাংলা
            </span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Import a custom 3D .glb specimen onto the cork bench"
            className="archival-card hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#3c382f] transition hover:border-[#415225] hover:text-[#3d4f20] cursor-pointer md:flex"
          >
            <Upload className="h-3 w-3 text-[#bd5d1d]" />
            <span>{t.importGlb}</span>
          </button>

          <div
            title={`${studiedPartIds.length} anatomical structures studied across ${ALL_SPECIMENS.length} species`}
            className="archival-card hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#3d4f20] lg:flex"
          >
            <Award className="h-3.5 w-3.5 text-[#bd5d1d]" />
            <span className="font-mono font-bold">{studiedPartIds.length}</span>
            <span className="text-[#6e685a]">{t.studied}</span>
          </div>

          {workspaceMode === "lab" && (
            <button
              type="button"
              onClick={() => setMobileInspectorOpen((v) => !v)}
              className="archival-card flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#211e18] cursor-pointer lg:hidden"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#415225]" />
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
              {/* Framed Rounded 3D Museum Bench Viewport */}
              <section className="relative min-h-0 flex-1 overflow-hidden rounded-[26px] border border-[#dcd4c4] bg-[#e8dfd0] shadow-[0_14px_34px_-18px_rgba(38,30,18,0.28)] ring-1 ring-inset ring-white/50">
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
