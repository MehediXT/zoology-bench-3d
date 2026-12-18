export type BodyRegion = "Head" | "Thorax" | "Abdomen" | "Internal";

export type SpecimenCategory =
  | "Insects"
  | "Invertebrates"
  | "Vertebrates"
  | "Cellular";

export type MetamorphosisType =
  | "Holometabolous"
  | "Hemimetabolous"
  | "Ametabolous / Direct"
  | "Amphibian Metamorphosis"
  | "Crustacean Larval Cycle"
  | "Planula-Medusa Cycle"
  | "Mitotic Cell Cycle";

export type SymmetryType =
  | "Bilateral"
  | "Radial"
  | "Pentaradial"
  | "Spherical / Polarized";

export interface Taxonomy {
  domain: string;
  kingdom: string;
  phylum: string;
  class: string;
  order: string;
  family: string;
  genus: string;
  species: string;
}

export interface LifeCycleStage {
  stage: string;
  duration: string;
  description: string;
}

export interface AnatomicalPart {
  id: string;
  meshId: string;
  name: string;
  scientificTerm: string;
  region: BodyRegion;
  position: [number, number, number];
  cameraOffset: [number, number, number];
  summary: string;
  physiologicalFunction: string;
  examNotes: string;
}

export interface CameraPresetConfig {
  position: [number, number, number];
  target: [number, number, number];
}

export interface ZoologySpecimen {
  id: string;
  commonName: string;
  scientificName: string;
  category: SpecimenCategory;
  accentColor: string;
  glbUrl?: string;
  taxonomy: Taxonomy;
  metamorphosis: MetamorphosisType;
  symmetry: SymmetryType;
  mouthparts: string;
  wingType: string;
  respiratorySystem: string;
  circulatorySystem: string;
  skeletonType: string;
  averageLengthMm: string;
  habitat: string;
  ecologicalRole: string;
  diagnosticTraits: string[];
  lifeCycle: LifeCycleStage[];
  cameraPresets: {
    whole: CameraPresetConfig;
    head: CameraPresetConfig;
    thorax: CameraPresetConfig;
    abdomen: CameraPresetConfig;
    dorsal?: CameraPresetConfig;
    ventral?: CameraPresetConfig;
  };
  parts: AnatomicalPart[];
}

export interface LevelOfLife {
  level: number;
  id: string;
  name: string;
  scientificDomain: string;
  scaleLabel: string;
  scaleMeters: string;
  color: string;
  summary: string;
  zoologyExample: string;
  keyProcesses: string[];
  examTakeaway: string;
  linkedSpecimenId?: string;
}

export interface PhylumComparison {
  no: number;
  phylum: string;
  gradeOfOrganization: string;
  keyIdentifyingCharacteristics: string;
  commonExamples: string;
  symmetry: string;
  germLayers: string;
  coelom: string;
  segmentation: string;
  skeleton: string;
  circulatory: string;
  respiratory: string;
  nervous: string;
  keyInnovation: string;
  featuredSpecimenId?: string;
}
