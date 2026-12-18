"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import {
  ArrowUpRight,
  Columns2,
  Eye,
  RotateCw,
  Sparkles,
} from "lucide-react";
import {
  ALL_SPECIMENS,
  ZoologySpecimen,
  getSpecimenById,
} from "@/data/insects";
import { useEntomologyStore } from "@/store/useEntomologyStore";
import { getPhylumLabel, getSpecimenName, UI_TEXT } from "@/lib/i18n";

const MiniSpecimenCanvas = dynamic(
  () => import("@/components/canvas/MiniSpecimenCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#ede7da] text-xs font-medium text-[#6e695c]">
        Loading 3D comparative stage...
      </div>
    ),
  }
);

interface ComparePreset {
  label: string;
  tag: string;
  leftId: string;
  rightId: string;
  highlight: string;
}

const COMPARE_PRESETS: ComparePreset[] = [
  {
    label: "Shark vs. Dolphin",
    tag: "Convergent Evolution",
    leftId: "carcharodon-carcharias",
    rightId: "tursiops-truncatus",
    highlight:
      "Classic convergent marine evolution: Shark (cartilage, gills, 2-chamber heart, VERTICAL tail fin) vs. Dolphin (mammal bone, blowhole lungs, 4-chamber heart, HORIZONTAL tail flukes).",
  },
  {
    label: "Honey Bee vs. Prawn",
    tag: "Insecta vs. Crustacea",
    leftId: "apis-mellifera",
    rightId: "macrobrachium-rosenbergii",
    highlight:
      "6 legs + 1 pair antennae + tracheae + golden hemolymph vs. 10 legs (Decapoda) + 2 pairs antennae + gills + blue copper hemocyanin.",
  },
  {
    label: "Bengal Tiger vs. Brown Bear",
    tag: "Digitigrade vs. Plantigrade",
    leftId: "panthera-tigris",
    rightId: "ursus-arctos",
    highlight:
      "Obligate felid hyper-carnivore (digitigrade toes, retractable claws, short gut) vs. omnivorous ursid (plantigrade soles, shoulder hump, 8 bpm winter hibernation).",
  },
  {
    label: "King Cobra vs. Sea Turtle",
    tag: "Squamata vs. Testudines",
    leftId: "ophiophagus-hannah",
    rightId: "chelonia-mydas",
    highlight:
      "Limbless venomous elapid with kinetic skull & single elongated right lung vs. armored marine herbivore with fused carapace & huge vaulted bilateral diving lungs.",
  },
  {
    label: "Shark vs. Trout",
    tag: "Cartilage vs. Bone",
    leftId: "carcharodon-carcharias",
    rightId: "salvelinus-malma",
    highlight:
      "Chondrichthyes (placoid denticles, naked gill slits, no swim bladder) vs. Actinopterygii (operculum, cycloid scales, bony endoskeleton).",
  },
  {
    label: "Liver Fluke vs. Roundworm",
    tag: "Acoelomate vs. Pseudocoelomate",
    leftId: "fasciola-hepatica",
    rightId: "ascaris-lumbricoides",
    highlight:
      "Platyhelminthes (flat, blind gut, flame cells) vs. Nematoda (cylindrical, complete digestive tube, hydrostatic pseudocoelom).",
  },
  {
    label: "Roundworm vs. Earthworm",
    tag: "Unsegmented vs. Metameric",
    leftId: "ascaris-lumbricoides",
    rightId: "metaphire-posthuma",
    highlight:
      "Pseudocoelomate non-segmented elastin cuticle vs. true eucoelomate metamerism with clitellum, setae, and closed blood vessels.",
  },
];

function getComparativeTraits(s: ZoologySpecimen) {
  const phylum = s.taxonomy.phylum;
  const cls = s.taxonomy.class;

  const bodyCavity =
    phylum === "Porifera" || phylum === "Cnidaria"
      ? "None (Diploblastic / Cellular)"
      : phylum === "Platyhelminthes"
        ? "Acoelomate (solid mesoderm)"
        : phylum === "Nematoda"
          ? "Pseudocoelomate"
          : s.category === "Cellular"
            ? "Membrane-bound organelles"
            : "True Eucoelomate";

  return {
    phylum,
    classOrder: `${cls} · ${s.taxonomy.order}`,
    symmetry: s.symmetry,
    bodyCavity,
    skeleton: s.skeletonType,
    circulation: s.circulatorySystem,
    respiration: s.respiratorySystem,
    feeding: s.mouthparts,
    development: s.metamorphosis,
  };
}

export function CompareStudio() {
  const language = useEntomologyStore((s) => s.language);
  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const t = UI_TEXT[language];
  const compareRightId = useEntomologyStore((s) => s.compareRightId);
  const selectInsect = useEntomologyStore((s) => s.selectInsect);
  const setCompareRightId = useEntomologyStore((s) => s.setCompareRightId);
  const setComparePair = useEntomologyStore((s) => s.setComparePair);
  const openSpecimenInLab = useEntomologyStore((s) => s.openSpecimenInLab);

  const [xrayOpacity, setXrayOpacity] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);
  const [leftInspect, setLeftInspect] = useState<string | null>(null);
  const [rightInspect, setRightInspect] = useState<string | null>(null);

  const leftSpecimen = getSpecimenById(selectedInsectId);
  const rightSpecimen = getSpecimenById(compareRightId);

  const leftTraits = getComparativeTraits(leftSpecimen);
  const rightTraits = getComparativeTraits(rightSpecimen);

  const activePreset = COMPARE_PRESETS.find(
    (p) => p.leftId === leftSpecimen.id && p.rightId === rightSpecimen.id
  );

  const rows: { label: string; left: string; right: string }[] = [
    { label: "Phylum", left: leftTraits.phylum, right: rightTraits.phylum },
    {
      label: "Class & Order",
      left: leftTraits.classOrder,
      right: rightTraits.classOrder,
    },
    { label: "Symmetry", left: leftTraits.symmetry, right: rightTraits.symmetry },
    {
      label: "Body Cavity / Coelom",
      left: leftTraits.bodyCavity,
      right: rightTraits.bodyCavity,
    },
    {
      label: "Skeletal System",
      left: leftTraits.skeleton,
      right: rightTraits.skeleton,
    },
    {
      label: "Circulatory System",
      left: leftTraits.circulation,
      right: rightTraits.circulation,
    },
    {
      label: "Gas Exchange",
      left: leftTraits.respiration,
      right: rightTraits.respiration,
    },
    {
      label: "Feeding / Mouthparts",
      left: leftTraits.feeding,
      right: rightTraits.feeding,
    },
    {
      label: "Development / Life Cycle",
      left: leftTraits.development,
      right: rightTraits.development,
    },
  ];

  return (
    <div className="flex h-full flex-col gap-3 overflow-y-auto px-1 pb-2">
      {/* Header & Exam Presets Bar */}
      <div className="rounded-3xl border border-[#e3dccd] bg-[#faf8f3] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#4a5a2b] uppercase">
              <Columns2 className="h-3.5 w-3.5" />
              {t.compareKicker}
            </div>
            <h1 className="font-serif text-xl font-bold text-[#23211b]">
              {t.compareTitle}
            </h1>
          </div>

          {/* Shared Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex items-center gap-2 rounded-full border border-[#e0d9c8] bg-[#f4efe4] px-3 py-1.5 text-[11px] font-semibold text-[#423f35]">
              <Eye className="h-3.5 w-3.5 text-[#4a5a2b]" />
              <span>{t.xray}</span>
              <input
                type="range"
                min={0.14}
                max={1}
                step={0.02}
                value={xrayOpacity}
                onChange={(e) => setXrayOpacity(parseFloat(e.target.value))}
                className="w-20 accent-[#4a5a2b] cursor-pointer"
              />
            </label>
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                autoRotate
                  ? "border-[#4a5a2b] bg-[#4a5a2b] text-white"
                  : "border-[#e0d9c8] bg-white text-[#423f35]"
              }`}
            >
              <RotateCw className="h-3.5 w-3.5" />
              {t.turntable}
            </button>
          </div>
        </div>

        {/* 1-Click Exam Presets */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {COMPARE_PRESETS.map((preset) => {
            const isActive =
              preset.leftId === leftSpecimen.id &&
              preset.rightId === rightSpecimen.id;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setComparePair(preset.leftId, preset.rightId);
                  setLeftInspect(null);
                  setRightInspect(null);
                }}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  isActive
                    ? "border-[#cc6822] bg-[#cc6822] text-white shadow-xs"
                    : "border-[#e2dac8] bg-[#f5f0e5] text-[#454137] hover:border-[#4a5a2b] hover:bg-white"
                }`}
              >
                {preset.label}
                <span
                  className={`ml-1.5 text-[10px] ${
                    isActive ? "text-amber-100" : "text-[#7a7464]"
                  }`}
                >
                  · {preset.tag}
                </span>
              </button>
            );
          })}
        </div>

        {activePreset && (
          <div className="mt-3 flex items-start gap-2 rounded-2xl border border-[#dce4cd] bg-[#f1f5e9] px-3.5 py-2 text-xs text-[#2d3a1a]">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4a5a2b]" />
            <span>
              <strong>Key Exam Distinction:</strong> {activePreset.highlight}
            </span>
          </div>
        )}
      </div>

      {/* Dual Interactive 3D Canvases */}
      <div className="grid min-h-[340px] grid-cols-1 gap-3 lg:grid-cols-2">
        {[
          {
            label: "Specimen A",
            specimen: leftSpecimen,
            onChange: (id: string) => {
              selectInsect(id);
              setLeftInspect(null);
            },
            inspect: leftInspect,
            setInspect: setLeftInspect,
            badgeColor: "bg-[#4a5a2b]",
          },
          {
            label: "Specimen B",
            specimen: rightSpecimen,
            onChange: (id: string) => {
              setCompareRightId(id);
              setRightInspect(null);
            },
            inspect: rightInspect,
            setInspect: setRightInspect,
            badgeColor: "bg-[#cc6822]",
          },
        ].map((pane) => (
          <div
            key={pane.label}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#e3dccd] bg-[#faf8f3] shadow-sm"
          >
            {/* Pane Selector Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebe5d7] px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${pane.badgeColor}`}
                >
                  {pane.label}
                </span>
                <select
                  value={pane.specimen.id}
                  onChange={(e) => pane.onChange(e.target.value)}
                  className="rounded-xl border border-[#dfd8c8] bg-white px-2.5 py-1 text-xs font-semibold text-[#23211b] outline-none focus:border-[#4a5a2b]"
                >
                  {ALL_SPECIMENS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {getSpecimenName(s, language)} (
                      {getPhylumLabel(s.taxonomy.phylum, language)})
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={() => openSpecimenInLab(pane.specimen.id)}
                className="flex items-center gap-1 rounded-full border border-[#dfd8c8] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4a5a2b] transition hover:bg-[#4a5a2b] hover:text-white cursor-pointer"
              >
                {t.openOnBench}
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            {/* 3D Viewport */}
            <div className="relative h-[300px] w-full bg-[#ede7da]">
              <MiniSpecimenCanvas
                key={pane.specimen.id}
                specimen={pane.specimen}
                xrayOpacity={xrayOpacity}
                autoRotate={autoRotate}
                onPartInspect={pane.setInspect}
              />
              <div className="pointer-events-none absolute top-3 left-3 rounded-2xl border border-[#dfd8c8]/90 bg-[#faf8f3]/90 px-3 py-1.5 backdrop-blur-sm">
                <div className="font-serif text-sm font-bold text-[#23211b]">
                  {getSpecimenName(pane.specimen, language)}
                </div>
                <div className="font-serif text-[11px] italic text-[#6e695c]">
                  {pane.specimen.scientificName}
                </div>
              </div>
              {pane.inspect && (
                <div className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#23211b]/88 px-3 py-1 text-[11px] font-medium text-white shadow">
                  Clicked: {pane.inspect}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Comparative Anatomy Matrix Table */}
      <div className="rounded-3xl border border-[#e3dccd] bg-[#faf8f3] p-4 shadow-sm">
        <h2 className="mb-3 font-serif text-base font-bold text-[#23211b]">
          {t.compareMatrixTitle}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#e3dccd] text-[11px] uppercase tracking-wider text-[#6e695c]">
                <th className="py-2 pr-4 font-bold">{t.traitCol}</th>
                <th className="py-2 pr-4 font-bold text-[#4a5a2b]">
                  {getSpecimenName(leftSpecimen, language)}
                </th>
                <th className="py-2 font-bold text-[#cc6822]">
                  {getSpecimenName(rightSpecimen, language)}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const differs = row.left !== row.right;
                return (
                  <tr
                    key={row.label}
                    className="border-b border-[#efe9dc] last:border-b-0"
                  >
                    <td className="py-2.5 pr-4 font-semibold text-[#3c382e]">
                      {row.label}
                    </td>
                    <td
                      className={`py-2.5 pr-4 ${
                        differs
                          ? "font-medium text-[#23211b]"
                          : "text-[#6e695c]"
                      }`}
                    >
                      {row.left}
                    </td>
                    <td
                      className={`py-2.5 ${
                        differs
                          ? "font-medium text-[#23211b]"
                          : "text-[#6e695c]"
                      }`}
                    >
                      {row.right}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
