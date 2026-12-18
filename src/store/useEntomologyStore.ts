import { create } from "zustand";
import { ALL_SPECIMENS, getSpecimenById } from "@/data/insects";

export type CameraPreset =
  | "whole"
  | "head"
  | "thorax"
  | "abdomen"
  | "dorsal"
  | "ventral";

export type InspectorTab = "overview" | "anatomy" | "quiz";
export type WorkspaceMode = "lab" | "levels" | "phylogeny";
export type LightingPreset = "museum" | "cryo" | "uv";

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

interface EntomologyStore {
  workspaceMode: WorkspaceMode;
  selectedInsectId: string;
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
  lightingPreset: LightingPreset;
  activeInspectorTab: InspectorTab;
  quizState: QuizState;

  setWorkspaceMode: (mode: WorkspaceMode) => void;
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
  setLightingPreset: (preset: LightingPreset) => void;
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
  workspaceMode: "lab",
  selectedInsectId: ALL_SPECIMENS[0].id,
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
  lightingPreset: "museum",
  activeInspectorTab: "anatomy",
  quizState: INITIAL_QUIZ_STATE,

  setWorkspaceMode: (mode) => set({ workspaceMode: mode }),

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

      return {
        selectedPartId: partId,
        cameraPreset: null,
        cameraNonce: state.cameraNonce + 1,
        xrayOpacity: nextXray,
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
  setLightingPreset: (preset) => set({ lightingPreset: preset }),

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
      const includeInternal =
        isCell ? true : (includeInternalArg ?? state.quizState.includeInternal);
      const pool = specimen.parts.filter((p) =>
        includeInternal ? true : p.region !== "Internal"
      );
      const finalPool = pool.length > 0 ? pool : specimen.parts;
      const selected = shuffle(finalPool)
        .slice(0, Math.min(8, finalPool.length))
        .map((p) => p.id);

      const firstPart = specimen.parts.find((p) => p.id === selected[0]);
      const nextXray =
        isCell || firstPart?.region === "Internal" ? 0.24 : 1;

      return {
        workspaceMode: "lab",
        activeInspectorTab: "quiz",
        showLabels: false,
        selectedPartId: null,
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
        return {
          selectedPartId: null,
          cameraPreset: "whole",
          cameraNonce: state.cameraNonce + 1,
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
      const nextXray =
        isCell || nextPart?.region === "Internal" ? 0.24 : 1;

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
