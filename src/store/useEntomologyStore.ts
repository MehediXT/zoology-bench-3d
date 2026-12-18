import { create } from "zustand";
import { ALL_SPECIMENS, getSpecimenById } from "@/data/insects";
import { Language } from "@/lib/i18n";

export type CameraPreset =
  | "whole"
  | "head"
  | "thorax"
  | "abdomen"
  | "dorsal"
  | "ventral";

export type InspectorTab = "overview" | "anatomy" | "quiz";
export type WorkspaceMode = "lab" | "compare" | "levels" | "phylogeny";
export type LightingPreset = "museum" | "cryo" | "uv";
export type SliceAxis = "off" | "x" | "y" | "z";

export interface QuizAnswerFeedback {
  clickedPartId: string;
  targetPartId: string;
  correct: boolean;
}

export interface QuizState {
  active: boolean;
  includeInternal: boolean;
  questionPartIds: string[];
  currentIndex: number;
  score: number;
  attempts: number;
  completed: boolean;
  lastAnswer: QuizAnswerFeedback | null;
}

export interface OrganLayers {
  circulatory: boolean;
  digestive: boolean;
  nervous: boolean;
}

interface PersistedMastery {
  studiedPartIds: string[];
  quizBestScores: Record<string, number>;
  mysteriesSolved: number;
}

const STORAGE_KEY = "zoology_bench_mastery_v1";
const LANG_STORAGE_KEY = "zoology_bench_lang_v1";

function loadLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const val = window.localStorage.getItem(LANG_STORAGE_KEY);
    return val === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

function saveLanguage(lang: Language) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

function loadMastery(): PersistedMastery {
  if (typeof window === "undefined") {
    return { studiedPartIds: [], quizBestScores: {}, mysteriesSolved: 0 };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { studiedPartIds: [], quizBestScores: {}, mysteriesSolved: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedMastery>;
    return {
      studiedPartIds: Array.isArray(parsed.studiedPartIds)
        ? parsed.studiedPartIds
        : [],
      quizBestScores: parsed.quizBestScores ?? {},
      mysteriesSolved:
        typeof parsed.mysteriesSolved === "number" ? parsed.mysteriesSolved : 0,
    };
  } catch {
    return { studiedPartIds: [], quizBestScores: {}, mysteriesSolved: 0 };
  }
}

function saveMastery(data: PersistedMastery) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

interface EntomologyStore {
  language: Language;
  workspaceMode: WorkspaceMode;
  selectedInsectId: string;
  compareRightId: string;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  cameraPreset: CameraPreset | null;
  cameraNonce: number;
  zoomSignal: { direction: "in" | "out"; nonce: number } | null;
  showLabels: boolean;
  explodedView: boolean;
  xrayOpacity: number;
  autoRotate: boolean;
  liveMotion: boolean;
  motionSpeed: number;
  hibernationMode: boolean;
  lightingPreset: LightingPreset;
  sliceAxis: SliceAxis;
  sliceOffset: number;
  organLayers: OrganLayers;
  lifeStageIndex: number; // -1 = Adult default
  customGlbUrl: string | null;
  customGlbName: string | null;
  microscopeOpen: boolean;
  activeInspectorTab: InspectorTab;
  quizState: QuizState;

  // Student mastery analytics
  studiedPartIds: string[];
  quizBestScores: Record<string, number>;
  mysteriesSolved: number;

  hydrateMastery: () => void;
  recordMysterySolved: () => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;

  setWorkspaceMode: (mode: WorkspaceMode) => void;
  setComparePair: (leftId: string, rightId: string) => void;
  setCompareRightId: (rightId: string) => void;
  openSpecimenInLab: (specimenId: string) => void;
  selectInsect: (insectId: string) => void;
  selectPart: (partId: string | null) => void;
  selectPartByMeshId: (meshId: string) => void;
  setHoveredPartId: (partId: string | null) => void;
  setHoveredByMeshId: (meshId: string | null) => void;
  setCameraPreset: (preset: CameraPreset) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  toggleLabels: () => void;
  setShowLabels: (show: boolean) => void;
  toggleExplodedView: () => void;
  setXrayOpacity: (opacity: number) => void;
  toggleAutoRotate: () => void;
  toggleLiveMotion: () => void;
  setMotionSpeed: (speed: number) => void;
  toggleHibernationMode: () => void;
  setLightingPreset: (preset: LightingPreset) => void;
  setSliceAxis: (axis: SliceAxis) => void;
  setSliceOffset: (offset: number) => void;
  toggleOrganLayer: (layer: keyof OrganLayers) => void;
  setLifeStageIndex: (idx: number) => void;
  setCustomGlb: (url: string | null, name: string | null) => void;
  setMicroscopeOpen: (open: boolean) => void;
  setActiveInspectorTab: (tab: InspectorTab) => void;

  startQuiz: (includeInternal?: boolean) => void;
  endQuiz: () => void;
  submitQuizGuessByMeshId: (meshId: string) => void;
  nextQuizQuestion: () => void;
  setQuizIncludeInternal: (include: boolean) => void;
}

const INITIAL_QUIZ_STATE: QuizState = {
  active: false,
  includeInternal: false,
  questionPartIds: [],
  currentIndex: 0,
  score: 0,
  attempts: 0,
  completed: false,
  lastAnswer: null,
};

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const useEntomologyStore = create<EntomologyStore>((set, get) => ({
  language: "en",
  workspaceMode: "lab",
  selectedInsectId: ALL_SPECIMENS[0].id,
  compareRightId: "pandinus-imperator",
  selectedPartId: null,
  hoveredPartId: null,
  cameraPreset: "whole",
  cameraNonce: 0,
  zoomSignal: null,
  showLabels: true,
  explodedView: false,
  xrayOpacity: 1,
  autoRotate: false,
  liveMotion: true,
  motionSpeed: 1.0,
  hibernationMode: false,
  lightingPreset: "museum",
  sliceAxis: "off",
  sliceOffset: 0.15,
  organLayers: { circulatory: true, digestive: true, nervous: true },
  lifeStageIndex: -1,
  customGlbUrl: null,
  customGlbName: null,
  microscopeOpen: false,
  activeInspectorTab: "anatomy",
  quizState: INITIAL_QUIZ_STATE,

  studiedPartIds: [],
  quizBestScores: {},
  mysteriesSolved: 0,

  hydrateMastery: () => {
    const data = loadMastery();
    const language = loadLanguage();
    set({ ...data, language });
  },

  setLanguage: (language) => {
    saveLanguage(language);
    set({ language });
  },

  toggleLanguage: () =>
    set((state) => {
      const next: Language = state.language === "en" ? "bn" : "en";
      saveLanguage(next);
      return { language: next };
    }),

  recordMysterySolved: () =>
    set((state) => {
      const next = state.mysteriesSolved + 1;
      saveMastery({
        studiedPartIds: state.studiedPartIds,
        quizBestScores: state.quizBestScores,
        mysteriesSolved: next,
      });
      return { mysteriesSolved: next };
    }),

  setWorkspaceMode: (mode) => set({ workspaceMode: mode }),

  setComparePair: (leftId, rightId) =>
    set({
      workspaceMode: "compare",
      selectedInsectId: leftId,
      compareRightId: rightId,
    }),

  setCompareRightId: (rightId) => set({ compareRightId: rightId }),

  openSpecimenInLab: (specimenId) =>
    set((state) => {
      const specimen = getSpecimenById(specimenId);
      const isCell = specimen.category === "Cellular";
      return {
        workspaceMode: "lab",
        selectedInsectId: specimen.id,
        selectedPartId: null,
        hoveredPartId: null,
        cameraPreset: "whole",
        cameraNonce: state.cameraNonce + 1,
        explodedView: false,
        sliceAxis: "off",
        lifeStageIndex: -1,
        customGlbUrl: null,
        customGlbName: null,
        xrayOpacity: isCell ? 0.32 : 1,
        quizState: {
          ...INITIAL_QUIZ_STATE,
          includeInternal: state.quizState.includeInternal,
        },
      };
    }),

  selectInsect: (insectId) =>
    set((state) => {
      const specimen = getSpecimenById(insectId);
      const isCell = specimen.category === "Cellular";
      return {
        selectedInsectId: specimen.id,
        selectedPartId: null,
        hoveredPartId: null,
        cameraPreset: "whole",
        cameraNonce: state.cameraNonce + 1,
        explodedView: false,
        sliceAxis: "off",
        lifeStageIndex: -1,
        customGlbUrl: null,
        customGlbName: null,
        xrayOpacity: isCell ? 0.32 : 1,
        quizState: {
          ...INITIAL_QUIZ_STATE,
          includeInternal: state.quizState.includeInternal,
        },
      };
    }),

  selectPart: (partId) =>
    set((state) => {
      if (!partId) {
        return { selectedPartId: null };
      }
      const specimen = getSpecimenById(state.selectedInsectId);
      const part = specimen.parts.find((p) => p.id === partId);
      const nextXray =
        part?.region === "Internal" && state.xrayOpacity > 0.35
          ? 0.25
          : state.xrayOpacity;

      const studiedPartIds = state.studiedPartIds.includes(partId)
        ? state.studiedPartIds
        : [...state.studiedPartIds, partId];

      if (studiedPartIds !== state.studiedPartIds) {
        saveMastery({
          studiedPartIds,
          quizBestScores: state.quizBestScores,
          mysteriesSolved: state.mysteriesSolved,
        });
      }

      return {
        selectedPartId: partId,
        studiedPartIds,
        cameraPreset: null,
        cameraNonce: state.cameraNonce + 1,
        xrayOpacity: nextXray,
        lifeStageIndex: -1,
        activeInspectorTab: state.quizState.active ? "quiz" : "anatomy",
      };
    }),

  selectPartByMeshId: (meshId) => {
    const state = get();
    if (state.quizState.active && !state.quizState.completed) {
      state.submitQuizGuessByMeshId(meshId);
      return;
    }
    const specimen = getSpecimenById(state.selectedInsectId);
    const part = specimen.parts.find((p) => p.meshId === meshId);
    if (part) {
      state.selectPart(part.id);
    }
  },

  setHoveredPartId: (partId) => set({ hoveredPartId: partId }),

  setHoveredByMeshId: (meshId) => {
    if (!meshId) {
      set({ hoveredPartId: null });
      return;
    }
    const specimen = getSpecimenById(get().selectedInsectId);
    const part = specimen.parts.find((p) => p.meshId === meshId);
    set({ hoveredPartId: part?.id ?? null });
  },

  setCameraPreset: (preset) =>
    set((state) => ({
      cameraPreset: preset,
      selectedPartId: null,
      cameraNonce: state.cameraNonce + 1,
    })),

  zoomIn: () =>
    set((state) => ({
      zoomSignal: {
        direction: "in",
        nonce: (state.zoomSignal?.nonce ?? 0) + 1,
      },
    })),

  zoomOut: () =>
    set((state) => ({
      zoomSignal: {
        direction: "out",
        nonce: (state.zoomSignal?.nonce ?? 0) + 1,
      },
    })),

  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),
  setShowLabels: (show) => set({ showLabels: show }),
  toggleExplodedView: () =>
    set((state) => ({ explodedView: !state.explodedView })),
  setXrayOpacity: (opacity) =>
    set({ xrayOpacity: Math.max(0.08, Math.min(1, opacity)) }),
  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),
  toggleLiveMotion: () => set((state) => ({ liveMotion: !state.liveMotion })),
  setMotionSpeed: (speed) =>
    set({ motionSpeed: Math.max(0.1, Math.min(2.0, speed)) }),
  toggleHibernationMode: () =>
    set((state) => ({ hibernationMode: !state.hibernationMode })),
  setLightingPreset: (preset) => set({ lightingPreset: preset }),
  setSliceAxis: (axis) =>
    set({ sliceAxis: axis, sliceOffset: axis === "off" ? 0.15 : 0.1 }),
  setSliceOffset: (offset) =>
    set({ sliceOffset: Math.max(-2.4, Math.min(2.4, offset)) }),
  toggleOrganLayer: (layer) =>
    set((state) => ({
      organLayers: {
        ...state.organLayers,
        [layer]: !state.organLayers[layer],
      },
    })),
  setLifeStageIndex: (idx) => set({ lifeStageIndex: idx }),
  setCustomGlb: (url, name) =>
    set((state) => {
      if (state.customGlbUrl && state.customGlbUrl.startsWith("blob:")) {
        URL.revokeObjectURL(state.customGlbUrl);
      }
      return {
        customGlbUrl: url,
        customGlbName: name,
        selectedPartId: null,
        cameraPreset: "whole",
        cameraNonce: state.cameraNonce + 1,
      };
    }),
  setMicroscopeOpen: (open) => set({ microscopeOpen: open }),

  setActiveInspectorTab: (tab) =>
    set((state) => {
      if (tab !== "quiz" && state.quizState.active) {
        return {
          activeInspectorTab: tab,
          quizState: {
            ...INITIAL_QUIZ_STATE,
            includeInternal: state.quizState.includeInternal,
          },
          showLabels: true,
        };
      }
      return { activeInspectorTab: tab };
    }),

  setQuizIncludeInternal: (include) =>
    set((state) => ({
      quizState: { ...state.quizState, includeInternal: include },
    })),

  startQuiz: (includeInternalArg) =>
    set((state) => {
      const specimen = getSpecimenById(state.selectedInsectId);
      const isCell = specimen.category === "Cellular";
      const includeInternal = isCell
        ? true
        : (includeInternalArg ?? state.quizState.includeInternal);
      const pool = specimen.parts.filter((p) =>
        includeInternal ? true : p.region !== "Internal"
      );
      const finalPool = pool.length > 0 ? pool : specimen.parts;
      const selected = shuffle(finalPool)
        .slice(0, Math.min(8, finalPool.length))
        .map((p) => p.id);

      const firstPart = specimen.parts.find((p) => p.id === selected[0]);
      const nextXray = isCell || firstPart?.region === "Internal" ? 0.24 : 1;

      return {
        workspaceMode: "lab",
        activeInspectorTab: "quiz",
        showLabels: false,
        selectedPartId: null,
        lifeStageIndex: -1,
        sliceAxis: "off",
        cameraPreset: "whole",
        cameraNonce: state.cameraNonce + 1,
        xrayOpacity: nextXray,
        autoRotate: false,
        quizState: {
          active: true,
          includeInternal,
          questionPartIds: selected,
          currentIndex: 0,
          score: 0,
          attempts: 0,
          completed: false,
          lastAnswer: null,
        },
      };
    }),

  endQuiz: () =>
    set((state) => {
      const specimen = getSpecimenById(state.selectedInsectId);
      return {
        showLabels: true,
        selectedPartId: null,
        xrayOpacity: specimen.category === "Cellular" ? 0.32 : 1,
        quizState: {
          ...INITIAL_QUIZ_STATE,
          includeInternal: state.quizState.includeInternal,
        },
      };
    }),

  submitQuizGuessByMeshId: (meshId) =>
    set((state) => {
      const { quizState } = state;
      if (!quizState.active || quizState.completed || quizState.lastAnswer) {
        return state;
      }
      const specimen = getSpecimenById(state.selectedInsectId);
      const clickedPart = specimen.parts.find((p) => p.meshId === meshId);
      const targetPartId = quizState.questionPartIds[quizState.currentIndex];
      if (!clickedPart || !targetPartId) return state;

      const correct = clickedPart.id === targetPartId;

      return {
        selectedPartId: targetPartId,
        cameraPreset: null,
        cameraNonce: state.cameraNonce + 1,
        quizState: {
          ...quizState,
          score: correct ? quizState.score + 1 : quizState.score,
          attempts: quizState.attempts + 1,
          lastAnswer: {
            clickedPartId: clickedPart.id,
            targetPartId,
            correct,
          },
        },
      };
    }),

  nextQuizQuestion: () =>
    set((state) => {
      const { quizState } = state;
      if (!quizState.active) return state;
      const nextIndex = quizState.currentIndex + 1;
      const specimen = getSpecimenById(state.selectedInsectId);
      const isCell = specimen.category === "Cellular";

      if (nextIndex >= quizState.questionPartIds.length) {
        const pct = Math.round(
          (quizState.score / Math.max(1, quizState.questionPartIds.length)) *
            100
        );
        const prevBest = state.quizBestScores[specimen.id] ?? 0;
        const quizBestScores =
          pct > prevBest
            ? { ...state.quizBestScores, [specimen.id]: pct }
            : state.quizBestScores;
        saveMastery({
          studiedPartIds: state.studiedPartIds,
          quizBestScores,
          mysteriesSolved: state.mysteriesSolved,
        });

        return {
          selectedPartId: null,
          cameraPreset: "whole",
          cameraNonce: state.cameraNonce + 1,
          quizBestScores,
          quizState: {
            ...quizState,
            completed: true,
            lastAnswer: null,
          },
        };
      }

      const nextPart = specimen.parts.find(
        (p) => p.id === quizState.questionPartIds[nextIndex]
      );
      const nextXray = isCell || nextPart?.region === "Internal" ? 0.24 : 1;

      return {
        selectedPartId: null,
        cameraPreset: "whole",
        cameraNonce: state.cameraNonce + 1,
        xrayOpacity: nextXray,
        quizState: {
          ...quizState,
          currentIndex: nextIndex,
          lastAnswer: null,
        },
      };
    }),
}));
