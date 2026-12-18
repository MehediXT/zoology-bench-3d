export * from "./types";
export * from "./levelsOfLife";
import { INSECTS_DATA } from "./insectsData";
import { ZOOLOGY_SPECIMENS } from "./zoologySpecimens";
import { SpecimenCategory, ZoologySpecimen } from "./types";

export const INSECT_SPECIMENS: ZoologySpecimen[] = INSECTS_DATA;
export const NON_INSECT_SPECIMENS: ZoologySpecimen[] = ZOOLOGY_SPECIMENS;
export const ALL_SPECIMENS: ZoologySpecimen[] = [
  ...INSECTS_DATA,
  ...ZOOLOGY_SPECIMENS,
];

export const SPECIMEN_CATEGORIES: SpecimenCategory[] = [
  "Insects",
  "Invertebrates",
  "Vertebrates",
  "Cellular",
];

export const ALL_PHYLA: string[] = Array.from(
  new Set(ALL_SPECIMENS.map((s) => s.taxonomy.phylum))
);

export const INSECT_ORDERS: string[] = Array.from(
  new Set(INSECT_SPECIMENS.map((s) => s.taxonomy.order))
);

export const METAMORPHOSIS_TYPES: string[] = Array.from(
  new Set(ALL_SPECIMENS.map((s) => s.metamorphosis))
);

export function getSpecimenById(id: string): ZoologySpecimen {
  return ALL_SPECIMENS.find((s) => s.id === id) ?? ALL_SPECIMENS[0];
}

export function getInsectById(id: string): ZoologySpecimen {
  return getSpecimenById(id);
}
