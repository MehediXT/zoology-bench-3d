"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  GitFork,
  HelpCircle,
  RefreshCw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { getSpecimenById } from "@/data/insects";
import { getPhylumLabel, getSpecimenName, UI_TEXT } from "@/lib/i18n";
import { useEntomologyStore } from "@/store/useEntomologyStore";

interface KeyChoice {
  label: string;
  trait: string;
  nextNodeId?: string;
  resultSpecimenId?: string;
}

interface KeyNode {
  id: string;
  stepNumber: string;
  question: string;
  a: KeyChoice;
  b: KeyChoice;
}

const KEY_NODES: Record<string, KeyNode> = {
  root: {
    id: "root",
    stepNumber: "1",
    question: "Examine tissue organization and body pores:",
    a: {
      label: "1a",
      trait:
        "Cellular grade without true tissues; numerous surface ostia, choanocytes, and spicules",
      resultSpecimenId: "scypha-sponge",
    },
    b: {
      label: "1b",
      trait: "True organized tissues present (Eumetazoa)",
      nextNodeId: "symmetry",
    },
  },
  symmetry: {
    id: "symmetry",
    stepNumber: "2",
    question: "Inspect primary adult body symmetry:",
    a: {
      label: "2a",
      trait:
        "Radial symmetry, diploblastic body, translucent bell, and cnidoblast stinging cells",
      resultSpecimenId: "aurelia-aurita",
    },
    b: {
      label: "2b",
      trait: "Triploblastic; bilateral symmetry (at least in larval stage)",
      nextNodeId: "echino",
    },
  },
  echino: {
    id: "echino",
    stepNumber: "3",
    question: "Check for pentaradial adult form and water vascular tube feet:",
    a: {
      label: "3a",
      trait:
        "Adult has 5-part pentaradial symmetry, spiny calcareous ossicles, and hydraulic tube feet",
      resultSpecimenId: "asterias-rubens",
    },
    b: {
      label: "3b",
      trait: "Remains bilaterally symmetrical as an adult",
      nextNodeId: "backbone",
    },
  },
  backbone: {
    id: "backbone",
    stepNumber: "4",
    question: "Determine presence of dorsal nerve cord & internal vertebral column:",
    a: {
      label: "4a",
      trait:
        "Phylum Chordata — dorsal hollow nerve cord, notochord, and internal skeleton",
      nextNodeId: "chordata_fins",
    },
    b: {
      label: "4b",
      trait: "Invertebrate — lacks vertebral column and dorsal notochord",
      nextNodeId: "invert_jointed",
    },
  },
  invert_jointed: {
    id: "invert_jointed",
    stepNumber: "5",
    question: "Look for jointed appendages and a chitinous exoskeleton:",
    a: {
      label: "5a",
      trait:
        "Phylum Arthropoda — jointed chitinous appendages, exoskeleton, and open hemocoel",
      nextNodeId: "arthropod_legs",
    },
    b: {
      label: "5b",
      trait: "Soft-bodied or worm-like without jointed chitinous legs",
      nextNodeId: "invert_mantle",
    },
  },
  arthropod_legs: {
    id: "arthropod_legs",
    stepNumber: "6",
    question: "Count walking legs and examine body regions (tagmata):",
    a: {
      label: "6a",
      trait:
        "8 walking legs, 2 tagmata (prosoma + opisthosoma), chelicerae, venomous telson, no antennae",
      resultSpecimenId: "pandinus-imperator",
    },
    b: {
      label: "6b",
      trait:
        "6 walking legs, 3 tagmata (head, thorax, abdomen), antennae, and wings (Class Insecta)",
      resultSpecimenId: "apis-mellifera",
    },
  },
  invert_mantle: {
    id: "invert_mantle",
    stepNumber: "7",
    question: "Check for muscular mantle, tentacles/arms, and radula:",
    a: {
      label: "7a",
      trait:
        "Phylum Mollusca — soft mantle, 8 sucker-lined arms, beak, radula, and 3 hearts",
      resultSpecimenId: "octopus-vulgaris",
    },
    b: {
      label: "7b",
      trait: "Elongated worm-like body without mantle or radula",
      nextNodeId: "worm_flat",
    },
  },
  worm_flat: {
    id: "worm_flat",
    stepNumber: "8",
    question: "Inspect cross-sectional shape and body cavity:",
    a: {
      label: "8a",
      trait:
        "Phylum Platyhelminthes — dorsoventrally flattened leaf-like acoelomate with flame cells & suckers",
      resultSpecimenId: "fasciola-hepatica",
    },
    b: {
      label: "8b",
      trait: "Cylindrical tubular worm body with complete mouth-to-anus gut",
      nextNodeId: "worm_segments",
    },
  },
  worm_segments: {
    id: "worm_segments",
    stepNumber: "9",
    question: "Examine external body wall for true ring-like metamerism:",
    a: {
      label: "9a",
      trait:
        "Phylum Nematoda — smooth unsegmented elastin cuticle and pseudocoelom",
      resultSpecimenId: "ascaris-lumbricoides",
    },
    b: {
      label: "9b",
      trait:
        "Phylum Annelida — true metameric ring segments, clitellum, setae, and nephridia",
      resultSpecimenId: "metaphire-posthuma",
    },
  },
  chordata_fins: {
    id: "chordata_fins",
    stepNumber: "10",
    question: "Check limbs vs. fins for aquatic gill respiration:",
    a: {
      label: "10a",
      trait: "Aquatic fish with paired fins and permanent adult gills",
      nextNodeId: "fish_skeleton",
    },
    b: {
      label: "10b",
      trait: "Tetrapod with four limbs (legs, flippers, or wings) and lungs",
      nextNodeId: "tetrapod_skin",
    },
  },
  fish_skeleton: {
    id: "fish_skeleton",
    stepNumber: "11",
    question: "Examine skeleton composition and gill covers:",
    a: {
      label: "11a",
      trait:
        "Class Chondrichthyes — cartilaginous skeleton, 5 naked gill slits, placoid dermal denticles",
      resultSpecimenId: "carcharodon-carcharias",
    },
    b: {
      label: "11b",
      trait:
        "Class Actinopterygii — bony ray-finned skeleton, protective operculum, swim bladder",
      resultSpecimenId: "salvelinus-malma",
    },
  },
  tetrapod_skin: {
    id: "tetrapod_skin",
    stepNumber: "12",
    question: "Check skin permeability and amniote adaptations:",
    a: {
      label: "12a",
      trait:
        "Class Amphibia — moist scaleless skin for cutaneous gas exchange; aquatic tadpole stage",
      resultSpecimenId: "agalychnis-callidryas",
    },
    b: {
      label: "12b",
      trait: "Amniote with dry scales, feathers, or fur/hair",
      nextNodeId: "amniote_cover",
    },
  },
  amniote_cover: {
    id: "amniote_cover",
    stepNumber: "13",
    question: "Inspect integument (outer covering) and thermoregulation:",
    a: {
      label: "13a",
      trait:
        "Class Reptilia — keratinous scutes/shell, ectothermic metabolism, flippers",
      resultSpecimenId: "chelonia-mydas",
    },
    b: {
      label: "13b",
      trait: "Endothermic (warm-blooded) with either feathers or fur/hair",
      nextNodeId: "endo_cover",
    },
  },
  endo_cover: {
    id: "endo_cover",
    stepNumber: "14",
    question: "Distinguish avian feathers from mammalian hair:",
    a: {
      label: "14a",
      trait:
        "Class Aves — plumage feathers, keratinous raptor beak, hollow bones, bipedal",
      resultSpecimenId: "sagittarius-serpentarius",
    },
    b: {
      label: "14b",
      trait:
        "Class Mammalia — dense fur coat, mammary glands, plantigrade paws, winter hibernation",
      resultSpecimenId: "ursus-arctos",
    },
  },
};

interface MysteryChallenge {
  specimenId: string;
  clues: string[];
  path: Record<string, "a" | "b">;
}

const MYSTERIES: MysteryChallenge[] = [
  {
    specimenId: "scypha-sponge",
    clues: [
      "Sessile marine filter feeder anchored to rocky reefs",
      "Water enters microscopic lateral pores and exits a central top osculum",
      "Lacks nerve cells, muscles, and true digestive organs",
    ],
    path: { root: "a" },
  },
  {
    specimenId: "aurelia-aurita",
    clues: [
      "Pelagic marine drifter pulsing through coastal waters",
      "Diploblastic gelatinous mesoglea with 4 horseshoe gonads",
      "Captures plankton with microscopic harpoon-like nematocysts",
    ],
    path: { root: "b", symmetry: "a" },
  },
  {
    specimenId: "asterias-rubens",
    clues: [
      "Benthic marine predator that everts its cardiac stomach to digest bivalves",
      "Possesses a calcareous sieve plate (madreporite) on the aboral disc",
      "Moves across rocks using hundreds of hydraulic tube feet",
    ],
    path: { root: "b", symmetry: "b", echino: "a" },
  },
  {
    specimenId: "fasciola-hepatica",
    clues: [
      "Endoparasite inhabiting the bile ducts of herbivorous mammals",
      "Leaf-shaped body with oral & ventral suckers and branched blind gut",
      "Excretes metabolic waste using protonephridial flame cells",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "b",
      invert_jointed: "b",
      invert_mantle: "b",
      worm_flat: "a",
    },
  },
  {
    specimenId: "ascaris-lumbricoides",
    clues: [
      "Unsegmented cylindrical parasite protected by a tough collagenous cuticle",
      "Body cavity is a fluid-filled pseudocoelom lacking complete mesodermal lining",
      "Moves in characteristic thrashing S-waves using longitudinal muscles only",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "b",
      invert_jointed: "b",
      invert_mantle: "b",
      worm_flat: "b",
      worm_segments: "a",
    },
  },
  {
    specimenId: "metaphire-posthuma",
    clues: [
      "Burrowing terrestrial detritivore vital for soil aeration",
      "Closed circulatory system with 5 pairs of pulsating aortic arches",
      "Shows true metameric segments, chitinous setae, and a swollen clitellum",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "b",
      invert_jointed: "b",
      invert_mantle: "b",
      worm_flat: "b",
      worm_segments: "b",
    },
  },
  {
    specimenId: "octopus-vulgaris",
    clues: [
      "Highly intelligent marine predator with instant chromatophore camouflage",
      "Pumps blue copper-based hemocyanin using 2 branchial hearts + 1 systemic heart",
      "Soft mantle cavity with 8 sucker-lined arms and a chitinous beak",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "b",
      invert_jointed: "b",
      invert_mantle: "a",
    },
  },
  {
    specimenId: "pandinus-imperator",
    clues: [
      "Nocturnal terrestrial arachnid that glows electric cyan under UV light",
      "Breathes through 4 pairs of ventral book lungs and senses vibrations via pectines",
      "Carries enlarged pincer pedipalps and a segmented tail ending in a venomous stinger",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "b",
      invert_jointed: "a",
      arthropod_legs: "a",
    },
  },
  {
    specimenId: "apis-mellifera",
    clues: [
      "Eusocial terrestrial pollinator communicating nectar bearings via waggle dances",
      "Possesses 2 pairs of coupled membranous wings and hind-leg pollen baskets",
      "Chitinous body divided into head, thorax, and striped abdomen with 6 legs",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "b",
      invert_jointed: "a",
      arthropod_legs: "b",
    },
  },
  {
    specimenId: "carcharodon-carcharias",
    clues: [
      "Apex pelagic marine predator detecting prey heartbeats via Ampullae of Lorenzini",
      "Maintains buoyancy with a huge squalene-rich liver rather than a swim bladder",
      "Skeleton made entirely of cartilage; 5 exposed lateral gill slits",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "a",
      chordata_fins: "a",
      fish_skeleton: "a",
    },
  },
  {
    specimenId: "salvelinus-malma",
    clues: [
      "Cold-water salmonid migrating between clear streams and coastal seas",
      "Breathes across gill filaments shielded by a hinged bony operculum",
      "Flexible fin rays supported by an ossified bony endoskeleton",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "a",
      chordata_fins: "a",
      fish_skeleton: "b",
    },
  },
  {
    specimenId: "agalychnis-callidryas",
    clues: [
      "Arboreal wetland insectivore with adhesive toe pads and resonant vocal sac",
      "Begins life as an aquatic gill-breathing tadpole before growing lungs & legs",
      "Relies on thin, moist, permeable skin to supplement pulmonary respiration",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "a",
      chordata_fins: "b",
      tetrapod_skin: "a",
    },
  },
  {
    specimenId: "chelonia-mydas",
    clues: [
      "Herbivorous marine migrator grazing coastal seagrass meadows",
      "Ribs and vertebrae are fused into a streamlined dorsal carapace covered in scutes",
      "Ectothermic amniote that returns to sandy beaches to lay leathery eggs",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "a",
      chordata_fins: "b",
      tetrapod_skin: "b",
      amniote_cover: "a",
    },
  },
  {
    specimenId: "sagittarius-serpentarius",
    clues: [
      "Sub-Saharan savanna predator that kills venomous snakes with rapid stomping kicks",
      "Bipedal, warm-blooded vertebrate with a crown of dark quill-like crest feathers",
      "Lightweight pneumatic bones and hooked raptorial beak",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "a",
      chordata_fins: "b",
      tetrapod_skin: "b",
      amniote_cover: "b",
      endo_cover: "a",
    },
  },
  {
    specimenId: "ursus-arctos",
    clues: [
      "Large omnivorous vertebrate exhibiting seasonal torpor (heart rate drops to ~8 bpm)",
      "Thick insulating fur coat, plantigrade feet with non-retractable claws",
      "Nurses altricial cubs with milk from mammary glands",
    ],
    path: {
      root: "b",
      symmetry: "b",
      echino: "b",
      backbone: "a",
      chordata_fins: "b",
      tetrapod_skin: "b",
      amniote_cover: "b",
      endo_cover: "b",
    },
  },
];

export function DichotomousKeyLab() {
  const language = useEntomologyStore((s) => s.language);
  const openSpecimenInLab = useEntomologyStore((s) => s.openSpecimenInLab);
  const recordMysterySolved = useEntomologyStore((s) => s.recordMysterySolved);
  const mysteriesSolved = useEntomologyStore((s) => s.mysteriesSolved);
  const t = UI_TEXT[language];

  const [mysteryIndex, setMysteryIndex] = useState(0);
  const [nodeId, setNodeId] = useState("root");
  const [history, setHistory] = useState<string[]>([]);
  const [wrongMsg, setWrongMsg] = useState<string | null>(null);
  const [solvedId, setSolvedId] = useState<string | null>(null);

  const mystery = MYSTERIES[mysteryIndex % MYSTERIES.length];
  const node = KEY_NODES[nodeId];
  const solvedSpecimen = solvedId ? getSpecimenById(solvedId) : null;

  const handleChoose = (branch: "a" | "b") => {
    const expected = mystery.path[nodeId];
    if (branch !== expected) {
      setWrongMsg(
        `Not quite — re-read the field specimen clues carefully and try couplet ${node.stepNumber}${expected}!`
      );
      return;
    }

    setWrongMsg(null);
    const chosen = branch === "a" ? node.a : node.b;
    setHistory((prev) => [...prev, `${chosen.label}: ${chosen.trait}`]);

    if (chosen.resultSpecimenId) {
      setSolvedId(chosen.resultSpecimenId);
      recordMysterySolved();
    } else if (chosen.nextNodeId) {
      setNodeId(chosen.nextNodeId);
    }
  };

  const nextMystery = () => {
    setMysteryIndex((i) => (i + 1) % MYSTERIES.length);
    setNodeId("root");
    setHistory([]);
    setWrongMsg(null);
    setSolvedId(null);
  };

  return (
    <div className="space-y-3 pt-1">
      {/* Mystery Specimen Field Dossier */}
      <div className="rounded-2xl border border-[#e3dccd] bg-white p-3.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[#4a5a2b] uppercase">
            <Compass className="h-3.5 w-3.5" />
            {t.mysteryTitle} #{(mysteryIndex % MYSTERIES.length) + 1}
          </span>
          <span className="rounded-full bg-[#e8efd9] px-2 py-0.5 font-mono text-[10px] font-bold text-[#36441e]">
            {t.solved}: {mysteriesSolved}
          </span>
        </div>

        <p className="mt-1.5 text-[11px] font-semibold text-[#23211b]">
          {t.fieldObs}:
        </p>
        <ul className="mt-1.5 space-y-1">
          {mystery.clues.map((clue, idx) => (
            <li
              key={idx}
              className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#544f44]"
            >
              <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[#cc6822]" />
              <span>{clue}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Solved Banner or Active Couplet */}
      {solvedSpecimen ? (
        <div className="rounded-2xl border border-[#b9cfa0] bg-[#eef5e6] p-4">
          <div className="flex items-center gap-2 text-[#36441e]">
            <CheckCircle2 className="h-5 w-5 text-[#4a5a2b]" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#4a5a2b]">
                {t.identified}
              </p>
              <h4 className="font-serif text-base font-bold text-[#23211b]">
                {getSpecimenName(solvedSpecimen, language)}
              </h4>
              <p className="font-serif text-xs italic text-[#4a5a2b]">
                {solvedSpecimen.scientificName} ·{" "}
                {getPhylumLabel(solvedSpecimen.taxonomy.phylum, language)}
              </p>
            </div>
          </div>

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => openSpecimenInLab(solvedSpecimen.id)}
              className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#4a5a2b] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#3a4821] cursor-pointer"
            >
              <span>{t.inspectIn3d}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={nextMystery}
              className="flex items-center justify-center gap-1 rounded-xl border border-[#c8d8b2] bg-white px-3 py-2 text-xs font-bold text-[#36441e] transition hover:bg-[#faf8f3] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{t.nextBtn}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e3dccd] bg-white p-3.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#cc6822]">
            <GitFork className="h-3.5 w-3.5" />
            {t.couplet} {node.stepNumber}
          </div>
          <p className="mt-1 text-xs font-bold text-[#23211b]">
            {node.question}
          </p>

          <div className="mt-2.5 space-y-2">
            {(["a", "b"] as const).map((branch) => {
              const opt = branch === "a" ? node.a : node.b;
              return (
                <button
                  key={branch}
                  type="button"
                  onClick={() => handleChoose(branch)}
                  className="flex w-full items-start gap-2 rounded-xl border border-[#e3ddd0] bg-[#faf8f3] p-2.5 text-left transition hover:border-[#4a5a2b] hover:bg-[#f2f6ea] cursor-pointer"
                >
                  <span className="mt-0.5 flex h-5 w-6 shrink-0 items-center justify-center rounded-md bg-[#4a5a2b] font-mono text-[10px] font-bold text-white">
                    {opt.label}
                  </span>
                  <span className="text-[11px] leading-relaxed text-[#3b3830]">
                    {opt.trait}
                  </span>
                </button>
              );
            })}
          </div>

          {wrongMsg && (
            <div className="mt-2.5 flex items-start gap-1.5 rounded-xl border border-[#e7b9b2] bg-[#fdf0ee] px-2.5 py-2 text-[11px] text-[#8c281c]">
              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{wrongMsg}</span>
            </div>
          )}
        </div>
      )}

      {/* Decision Trail */}
      {history.length > 0 && (
        <div className="rounded-2xl border border-[#e6e0d3] bg-[#faf8f3] p-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#8c8678]">
              <HelpCircle className="h-3 w-3" />
              {t.keyPath}
            </span>
            <button
              type="button"
              onClick={nextMystery}
              className="text-[10px] font-semibold text-[#6e695c] underline hover:text-[#23211b] cursor-pointer"
            >
              {t.skipSpecimen}
            </button>
          </div>
          <ol className="space-y-1 text-[10px] leading-relaxed text-[#544f44]">
            {history.map((item, idx) => (
              <li key={idx} className="truncate">
                ✓ {item}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
