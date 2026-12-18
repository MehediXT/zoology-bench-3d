import { LevelOfLife, PhylumComparison } from "./types";

export const LEVELS_OF_LIFE: LevelOfLife[] = [
  {
    level: 1,
    id: "subatomic",
    name: "Subatomic Particles",
    scientificDomain: "Quantum Biophysics",
    scaleLabel: "1 fm – 10 fm",
    scaleMeters: "10⁻¹⁵ m",
    color: "#0284c7",
    summary:
      "Protons, neutrons, and electrons establish atomic identity, covalent bond geometry, and the electrochemical gradients that power every living cell.",
    zoologyExample:
      "Mitochondrial electron transport pumps H⁺ protons across the inner cristae membrane to spin ATP synthase motors driving insect flight and mammalian heartbeats.",
    keyProcesses: [
      "Electron transport chains & redox chemistry",
      "Chemiosmotic H⁺ proton-motive force",
      "Ionic charge gradients (Na⁺, K⁺, Ca²⁺) in neurons",
    ],
    examTakeaway:
      "Every nerve impulse and muscle contraction ultimately depends on transmembrane electrical potential carried by charged ions and electrons.",
    linkedSpecimenId: "eukaryotic-cell",
  },
  {
    level: 2,
    id: "atomic",
    name: "Atoms (Bioelements)",
    scientificDomain: "Bioinorganic Chemistry",
    scaleLabel: "0.05 nm – 0.3 nm",
    scaleMeters: "10⁻¹⁰ m",
    color: "#0ea5e9",
    summary:
      "Six core elements—Carbon, Hydrogen, Nitrogen, Oxygen, Phosphorus, and Sulfur (CHNOPS)—account for >98% of animal dry mass, alongside trace catalytic metals.",
    zoologyExample:
      "Iron (Fe²⁺) sits at the center of vertebrate & earthworm hemoglobin (red blood), whereas Copper (Cu²⁺) binds oxygen in octopus, prawn, and scorpion hemocyanin (blue blood).",
    keyProcesses: [
      "Carbon tetravalent backbone bonding",
      "Transition-metal oxygen binding (Fe²⁺ vs. Cu²⁺)",
      "Calcium (Ca²⁺) biomineralization in bone, shells & ossicles",
    ],
    examTakeaway:
      "Red hemoglobin uses Iron (Fe), while blue hemocyanin in Mollusca and Crustacea uses Copper (Cu) to transport O₂.",
    linkedSpecimenId: "octopus-vulgaris",
  },
  {
    level: 3,
    id: "molecular",
    name: "Simple Molecules & Metabolites",
    scientificDomain: "Metabolic Biochemistry",
    scaleLabel: "0.3 nm – 2 nm",
    scaleMeters: "10⁻⁹ m",
    color: "#38bdf8",
    summary:
      "Small polar and organic molecules—water (H₂O), dissolved gases (O₂, CO₂), glucose, amino acids, ATP, and neurotransmitters—act as the currency and solvent of life.",
    zoologyExample:
      "Dissolved O₂ diffuses across fish gill lamellae and frog skin; acetylcholine bridges neuromuscular junctions; trehalose sugar fuels insect hemolymph during migration.",
    keyProcesses: [
      "ATP hydrolysis liberating cellular free energy",
      "Osmoregulation & hydrogen bonding in liquid water",
      "Synaptic neurotransmitter release & hormone signaling",
    ],
    examTakeaway:
      "Insects store blood sugar mainly as trehalose (a non-reducing disaccharide) rather than vertebrate glucose, allowing high concentrations in hemolymph.",
    linkedSpecimenId: "apis-mellifera",
  },
  {
    level: 4,
    id: "macromolecular",
    name: "Biomolecules & Macromolecules",
    scientificDomain: "Molecular Zoology",
    scaleLabel: "2 nm – 50 nm",
    scaleMeters: "10⁻⁸ m",
    color: "#06b6d4",
    summary:
      "Monomers polymerize into the four grand macromolecules of animal life: proteins, nucleic acids (DNA/RNA), structural polysaccharides, and membrane lipids.",
    zoologyExample:
      "Chitin (poly-N-acetylglucosamine) forms arthropod exoskeletons; collagen builds vertebrate tendons; neurotoxic three-finger proteins arm King Cobra venom.",
    keyProcesses: [
      "DNA replication, transcription & ribosomal translation",
      "Actin-myosin contractile filament sliding",
      "Chitin, collagen & keratin biopolymer assembly",
    ],
    examTakeaway:
      "Chitin is a structural nitrogenous polysaccharide—never confuse it with keratin (a fibrous vertebrate protein found in claws, scales, and feathers).",
    linkedSpecimenId: "ophiophagus-hannah",
  },
  {
    level: 5,
    id: "organelle",
    name: "Subcellular Organelles",
    scientificDomain: "Cell Ultrastructure",
    scaleLabel: "50 nm – 5 µm",
    scaleMeters: "10⁻⁷ – 10⁻⁶ m",
    color: "#14b8a6",
    summary:
      "Membrane-bound compartments divide eukaryotic animal cells into specialized metabolic micro-factories for respiration, protein folding, secretion, and recycling.",
    zoologyExample:
      "Insect asynchronous flight muscles contain densely packed mitochondria (sarcosomes) occupying up to 40% of fiber volume to sustain 230 Hz wingbeats.",
    keyProcesses: [
      "Oxidative phosphorylation in mitochondrial cristae",
      "Protein folding in rough ER & Golgi vesicular sorting",
      "Intracellular digestion via acidic lysosomes",
    ],
    examTakeaway:
      "Mitochondria possess double membranes and circular mtDNA—landmark evidence supporting the Endosymbiotic Theory.",
    linkedSpecimenId: "eukaryotic-cell",
  },
  {
    level: 6,
    id: "cellular",
    name: "Cells (Fundamental Unit of Life)",
    scientificDomain: "Cytology",
    scaleLabel: "10 µm – 100 µm",
    scaleMeters: "10⁻⁵ – 10⁻⁴ m",
    color: "#10b981",
    summary:
      "The smallest structural and functional unit capable of autonomous life. Animal cells lack rigid cell walls, enabling phagocytosis, amoeboid motility, and embryonic gastrulation.",
    zoologyExample:
      "Cnidarian cnidocytes fire harpoon-like nematocysts in <700 nanoseconds; sponge choanocytes pump water; mammalian erythrocytes eject nuclei to maximize O₂ capacity.",
    keyProcesses: [
      "Mitosis & meiotic gametogenesis",
      "Selective transport across phospholipid bilayers",
      "Action potential propagation & sensory transduction",
    ],
    examTakeaway:
      "Animals are multicellular, heterotrophic eukaryotes lacking cell walls and organizing extracellular matrices with collagen.",
    linkedSpecimenId: "eukaryotic-cell",
  },
  {
    level: 7,
    id: "tissue",
    name: "Tissues (Histology)",
    scientificDomain: "Animal Histology",
    scaleLabel: "100 µm – 2 mm",
    scaleMeters: "10⁻⁴ – 10⁻³ m",
    color: "#22c55e",
    summary:
      "Coordinated assemblies of specialized cells and extracellular matrix forming four primary animal tissue classes: Epithelial, Connective, Muscular, and Nervous.",
    zoologyExample:
      "Epithelial epidermis secretes arthropod cuticle and reptile scales; cardiac striated myocardium contracts rhythmically without voluntary input.",
    keyProcesses: [
      "Embryonic germ-layer differentiation (ectoderm, mesoderm, endoderm)",
      "Barrier secretion, gas diffusion & selective absorption",
      "Sarcomere actin-myosin force generation",
    ],
    examTakeaway:
      "Sponges (Porifera) lack true tissues (Parazoa); Cnidaria (Hydra & Jellyfish) are diploblastic (2 germ layers); Bilateria are triploblastic (3 germ layers).",
    linkedSpecimenId: "hydra-vulgaris",
  },
  {
    level: 8,
    id: "organ",
    name: "Organs",
    scientificDomain: "Functional Anatomy",
    scaleLabel: "1 mm – 40 cm",
    scaleMeters: "10⁻³ – 10⁻¹ m",
    color: "#84cc16",
    summary:
      "Discrete anatomical structures uniting multiple tissue types to perform specialized physiological jobs such as pumping blood, echolocation, photoreception, or filtration.",
    zoologyExample:
      "The dolphin acoustic melon & convoluted neocortex, cephalopod blind-spot-free camera eye, shark ampullae of Lorenzini, and Bengal Tiger carnassial jaw.",
    keyProcesses: [
      "Sensory transduction (vision, sonar echolocation, electroreception)",
      "Metabolic filtration (Malpighian tubules, nephridia, kidneys)",
      "Mechanical propulsion & hydrodynamic balance",
    ],
    examTakeaway:
      "Octopus and vertebrate camera eyes are classic analogous structures (convergent evolution); octopus eyes lack a retinal blind spot!",
    linkedSpecimenId: "tursiops-truncatus",
  },
  {
    level: 9,
    id: "organ-system",
    name: "Organ Systems",
    scientificDomain: "Comparative Physiology",
    scaleLabel: "1 cm – 3 m",
    scaleMeters: "10⁻² – 10⁰ m",
    color: "#eab308",
    summary:
      "Integrated multi-organ networks governing circulation, respiration, digestion, excretion, neural integration, immunity, locomotion, and reproduction.",
    zoologyExample:
      "Compare open hemocoel circulation in insects and prawns with 3-heart cephalopods, single-circuit gills in sharks, and 4-chambered double circulation in tigers & bears.",
    keyProcesses: [
      "Double-circuit pulmonary & systemic hemodynamics",
      "Homeostasis, osmoregulation & thermoregulation",
      "Endocrine regulation of ecdysis (ecdysone & JH)",
    ],
    examTakeaway:
      "Toggle X-Ray or Dissection Slicer on the 3D Bench to watch venous deoxygenated blood transform into bright arterial oxygenated blood inside lungs and gills!",
    linkedSpecimenId: "panthera-tigris",
  },
  {
    level: 10,
    id: "organism",
    name: "Organism (Individual Specimen)",
    scientificDomain: "Organismal Zoology & Morphology",
    scaleLabel: "0.5 mm – 30 m",
    scaleMeters: "10⁻³ – 10¹ m",
    color: "#f59e0b",
    summary:
      "A complete living animal integrating all organ systems to survive, forage, evade predators, adapt behaviorally, and pass genes to the next generation.",
    zoologyExample:
      "Explore all 30 interactive 3D organisms in the Zoology Bench—spanning all 9 major animal phyla from Porifera sponges to Bengal Tigers and Bottlenose Dolphins.",
    keyProcesses: [
      "Metamorphosis (holometabolous, hemimetabolous, amphibian)",
      "Thermoregulation (ectothermy vs. endothermy & hibernation)",
      "Foraging, camouflage, mimicry & long-distance migration",
    ],
    examTakeaway:
      "Over 80% of all described animal species are arthropods (insects, arachnids, crustaceans), with insects alone exceeding 1 million named species.",
    linkedSpecimenId: "carcharodon-carcharias",
  },
  {
    level: 11,
    id: "population",
    name: "Population & Superorganism",
    scientificDomain: "Population Genetics & Ethology",
    scaleLabel: "10 m – 500 km",
    scaleMeters: "10¹ – 10⁵ m",
    color: "#f97316",
    summary:
      "A localized group of interbreeding individuals of the same species sharing a common gene pool, social hierarchy, and density-dependent ecological pressures.",
    zoologyExample:
      "A eusocial honey bee hive (60,000 workers), cooperative Bottlenose Dolphin pods using signature whistles, or migratory locust swarms triggered by serotonin.",
    keyProcesses: [
      "Natural selection, gene flow & genetic drift",
      "r-selected vs. K-selected reproductive strategies",
      "Kin selection & cooperative social behavior",
    ],
    examTakeaway:
      "Hymenopteran sisters share 75% of genes on average under haplodiploidy (diploid females, haploid males), favoring altruistic worker castes.",
    linkedSpecimenId: "locusta-migratoria",
  },
  {
    level: 12,
    id: "community",
    name: "Biological Community",
    scientificDomain: "Community Ecology",
    scaleLabel: "100 m – 50 km",
    scaleMeters: "10² – 10⁴ m",
    color: "#fb7185",
    summary:
      "All interacting populations of different species coexisting in a habitat through predation, herbivory, parasitism, competition, and mutualism.",
    zoologyExample:
      "Intertidal webs where starfish control mussels, ophiophagous King Cobras regulating other snakes, and apex Royal Bengal Tigers structuring deer-forest trophic cascades.",
    keyProcesses: [
      "Trophic cascades & keystone predator regulation",
      "Batesian & Müllerian mimicry complexes",
      "Coevolution (angiosperms & insect pollinators)",
    ],
    examTakeaway:
      "Robert Paine coined 'keystone species' after removing sea stars from rocky intertidal communities caused mussel monocultures to collapse local biodiversity.",
    linkedSpecimenId: "asterias-rubens",
  },
  {
    level: 13,
    id: "ecosystem",
    name: "Ecosystem",
    scientificDomain: "Ecosystem Ecology",
    scaleLabel: "1 km – 1,000 km",
    scaleMeters: "10³ – 10⁶ m",
    color: "#ec4899",
    summary:
      "The coupled network of biotic communities interacting with abiotic solar energy flows and biogeochemical cycles (water, carbon, nitrogen, phosphorus).",
    zoologyExample:
      "Saproxylic beetles & earthworms mineralize soil nitrogen; Giant Freshwater Prawns link estuarine & freshwater food webs; sea turtles maintain seagrass carbon sinks.",
    keyProcesses: [
      "10% trophic energy transfer efficiency (Lindeman's law)",
      "Decomposer nutrient mineralization & soil aeration",
      "Aquatic-terrestrial energy subsidies",
    ],
    examTakeaway:
      "Energy flows unidirectionally through ecosystems (sun → producers → consumers → heat), while chemical nutrients cycle continuously.",
    linkedSpecimenId: "macrobrachium-rosenbergii",
  },
  {
    level: 14,
    id: "landscape",
    name: "Landscape & Ecoregion",
    scientificDomain: "Landscape & Conservation Ecology",
    scaleLabel: "10 km – 2,000 km",
    scaleMeters: "10⁴ – 10⁶ m",
    color: "#d946ef",
    summary:
      "A spatially heterogeneous mosaic of linked ecosystems—forests, tidal rivers, floodplains, and coastal shelves—connected by animal migration corridors and gene flow.",
    zoologyExample:
      "The Sundarbans mangrove-estuary landscape links swimming Royal Bengal Tigers, brackish Giant Freshwater Prawns, and coastal fisheries across tidal channels.",
    keyProcesses: [
      "Wildlife corridors & metapopulation rescue effects",
      "Anadromous & catadromous river-to-sea migrations",
      "Habitat fragmentation & edge-effect mitigation",
    ],
    examTakeaway:
      "Protecting connected habitat corridors prevents inbreeding depression in wide-ranging apex carnivores like Bengal Tigers and Scandinavian Brown Bears.",
    linkedSpecimenId: "panthera-tigris",
  },
  {
    level: 15,
    id: "biome",
    name: "Biome",
    scientificDomain: "Biogeography",
    scaleLabel: "1,000 km – 10,000 km",
    scaleMeters: "10⁶ – 10⁷ m",
    color: "#8b5cf6",
    summary:
      "Major continental or oceanic ecological zones sculpted by climate (temperature, precipitation, salinity, currents) hosting convergent evolutionary adaptations.",
    zoologyExample:
      "Neotropical rainforests (red-eyed tree frogs), pelagic oceans (great white sharks & bottlenose dolphins), Asian mangroves (Bengal tigers & king cobras), and boreal taiga (brown bears).",
    keyProcesses: [
      "Latitudinal diversity gradient (tropics peak in species richness)",
      "Convergent marine evolution (shark vs. dolphin body plans)",
      "Altitudinal & pelagic depth zonation",
    ],
    examTakeaway:
      "Tropical rainforests cover <7% of Earth's land yet harbor over 50% of all terrestrial arthropod and amphibian species.",
    linkedSpecimenId: "agalychnis-callidryas",
  },
  {
    level: 16,
    id: "biosphere",
    name: "Biosphere (Planetary Life)",
    scientificDomain: "Global Biodiversity & Conservation Biology",
    scaleLabel: "12,742 km (Earth)",
    scaleMeters: "10⁷ m",
    color: "#3b82f6",
    summary:
      "The entire global sum of all ecosystems—from 11 km deep abyssal trenches to high-altitude aerial plankton—sustained by 3.8 billion years of biological evolution.",
    zoologyExample:
      "Over 1.5 million described animal species (and an estimated 7–10 million total) sustain planetary oxygen, pollination, carbon sequestration, and food web resilience.",
    keyProcesses: [
      "Planetary carbon, nitrogen & oxygen regulation",
      "Continental drift & macroevolutionary radiations",
      "Global IUCN conservation & biodiversity monitoring",
    ],
    examTakeaway:
      "The Cambrian Explosion (~541 Ma) established nearly all modern animal body plans (phyla) studied in comparative zoology today.",
    linkedSpecimenId: "danaus-plexippus",
  },
];

export const PHYLA_COMPARISON: PhylumComparison[] = [
  {
    no: 1,
    phylum: "Porifera",
    gradeOfOrganization: "Cellular Grade (Level 3)",
    keyIdentifyingCharacteristics:
      "Numerous body pores (ostia), choanocyte (collar) cells, and a water canal system.",
    commonExamples: "Sponge (Scypha / Sycon), Spongilla, Euspongia",
    symmetry: "Asymmetrical (or Radial in Scypha)",
    germLayers: "Cellular Grade (No true germ layers / Parazoa)",
    coelom: "Acoelomate (Central Spongocoel cavity)",
    segmentation: "None",
    skeleton: "Calcareous (CaCO₃) or siliceous spicules & spongin fibers",
    circulatory: "None (water canal system circulates nutrients)",
    respiratory: "Direct cellular diffusion via canal water flow",
    nervous: "Absent (no neurons or true tissues)",
    keyInnovation: "Ostia pores, flagellated choanocytes & water canal system",
    featuredSpecimenId: "scypha-sponge",
  },
  {
    no: 2,
    phylum: "Cnidaria",
    gradeOfOrganization: "Tissue Grade (Level 4)",
    keyIdentifyingCharacteristics:
      "Cnidoblast cells (with stinging nematocysts), coelenteron (gastrovascular) cavity, and diploblastic body.",
    commonExamples: "Hydra (Hydra vulgaris), Moon Jellyfish (Aurelia), Corals, Sea Anemones",
    symmetry: "Radial",
    germLayers: "Diploblastic (Ectoderm + Endoderm + Mesoglea)",
    coelom: "Acoelomate (Coelenteron / gastrovascular cavity)",
    segmentation: "None",
    skeleton: "Hydrostatic mesoglea (or CaCO₃ in stony corals)",
    circulatory: "None (gastrovascular diffusion)",
    respiratory: "Direct cutaneous diffusion",
    nervous: "Diffuse nerve net + marginal rhopalia statocysts",
    keyInnovation: "Cnidoblasts (nematocysts), coelenteron & true tissues",
    featuredSpecimenId: "hydra-vulgaris",
  },
  {
    no: 3,
    phylum: "Platyhelminthes",
    gradeOfOrganization: "Organ Grade (Level 5)",
    keyIdentifyingCharacteristics:
      "Dorsoventrally flattened body, flame cells (protonephridia) for excretion, and attachment suckers.",
    commonExamples: "Liver fluke (Fasciola hepatica), Tapeworm (Taenia), Planaria",
    symmetry: "Bilateral",
    germLayers: "Triploblastic",
    coelom: "Acoelomate (filled with spongy parenchyma)",
    segmentation: "Unsegmented (tapeworm proglottids are strobilation)",
    skeleton: "Hydrostatic parenchyma",
    circulatory: "None (flattened body allows direct diffusion)",
    respiratory: "Cutaneous diffusion (often anaerobic in endoparasites)",
    nervous: "Cephalized cerebral ganglia + ladder-like nerve cords",
    keyInnovation: "Bilateral symmetry, cephalization, mesoderm & flame cells",
    featuredSpecimenId: "fasciola-hepatica",
  },
  {
    no: 4,
    phylum: "Nematoda",
    gradeOfOrganization: "Organ-System Grade (Level 6)",
    keyIdentifyingCharacteristics:
      "Cylindrical unsegmented body, tough elastin/collagen cuticle, and fluid-filled pseudocoelom.",
    commonExamples: "Roundworm (Ascaris lumbricoides), Pinworm, Filarial worm",
    symmetry: "Bilateral",
    germLayers: "Triploblastic (Ecdysozoa)",
    coelom: "Pseudocoelomate (false body cavity)",
    segmentation: "Unsegmented",
    skeleton: "High-pressure hydrostatic pseudocoelom + tough elastin cuticle",
    circulatory: "None (pseudocoelomic fluid distributes nutrients)",
    respiratory: "Cutaneous diffusion",
    nervous: "Circum-pharyngeal nerve ring + dorsal & ventral nerve cords",
    keyInnovation: "Complete one-way digestive tract (mouth → anus) & pseudocoelom",
    featuredSpecimenId: "ascaris-lumbricoides",
  },
  {
    no: 5,
    phylum: "Mollusca",
    gradeOfOrganization: "Organ-System Grade (Level 6–7)",
    keyIdentifyingCharacteristics:
      "Soft unsegmented muscular body, mantle membrane, radula (rasping tongue), and calcareous shell.",
    commonExamples: "Apple Snail (Pila), Freshwater Mussel, Common Octopus",
    symmetry: "Bilateral (secondary torsion in gastropods)",
    germLayers: "Triploblastic (Protostome)",
    coelom: "True Eucoelom (reduced around pericardium)",
    segmentation: "Unsegmented (head-foot, visceral mass, mantle)",
    skeleton: "External CaCO₃ shell (reduced/lost in Octopus)",
    circulatory: "Open (Closed with 3 hearts in Cephalopoda!)",
    respiratory: "Ctenidia (gills) or mantle pulmonary sac",
    nervous: "Paired ganglia; advanced lobed brain in Cephalopods",
    keyInnovation: "Mantle membrane, rasping radula & cephalopod intelligence",
    featuredSpecimenId: "octopus-vulgaris",
  },
  {
    no: 6,
    phylum: "Annelida",
    gradeOfOrganization: "Organ-System Grade (Level 6–7)",
    keyIdentifyingCharacteristics:
      "Ring-like true metameric segmented body, segmental nephridia (excretion), and locomotory setae/parapodia.",
    commonExamples: "Earthworm (Metaphire posthuma), Leech (Hirudinaria), Nereis",
    symmetry: "Bilateral",
    germLayers: "Triploblastic (Protostome)",
    coelom: "True Eucoelomate (Schizocoelous, partitioned by septa)",
    segmentation: "True Metamerism (internal & external ring segments)",
    skeleton: "Fluid-filled coelomic hydrostatic segments",
    circulatory: "Closed (dorsal/ventral vessels + aortic arch hearts)",
    respiratory: "Moist cutaneous skin respiration (or parapodial gills)",
    nervous: "Supraesophageal cerebral ganglia + solid ventral nerve cord",
    keyInnovation: "True metamerism, closed blood circulation & nephridia",
    featuredSpecimenId: "metaphire-posthuma",
  },
  {
    no: 7,
    phylum: "Arthropoda",
    gradeOfOrganization: "Organ-System Grade (Level 6–8)",
    keyIdentifyingCharacteristics:
      "Jointed appendages, chitinous exoskeleton, compound eyes, and hemocoel (open blood cavity).",
    commonExamples: "Grasshopper, Honey Bee, Prawn, Spider, Emperor Scorpion",
    symmetry: "Bilateral",
    germLayers: "Triploblastic (Ecdysozoan Protostome)",
    coelom: "Reduced; main body cavity is a Hemocoel",
    segmentation: "Tagmosis (Head, Thorax, Abdomen / Cephalothorax)",
    skeleton: "Chitinous jointed exoskeleton (molted via ecdysis)",
    circulatory: "Open (dorsal tubular heart with ostia & hemocoel)",
    respiratory: "Tracheae & spiracles, book lungs, or gills",
    nervous: "Brain + double solid ventral nerve cord + compound eyes",
    keyInnovation: "Jointed limbs, insect flight & complete metamorphosis",
    featuredSpecimenId: "locusta-migratoria",
  },
  {
    no: 8,
    phylum: "Echinodermata",
    gradeOfOrganization: "Organ-System Grade (Level 6–7)",
    keyIdentifyingCharacteristics:
      "Spiny calcareous skin, adult pentaradial symmetry, and hydraulic water vascular system (tube feet).",
    commonExamples: "Starfish (Asterias rubens), Sea cucumber, Sea urchin",
    symmetry: "Pentaradial (adult) / Bilateral (larva)",
    germLayers: "Triploblastic (Deuterostome)",
    coelom: "True Eucoelomate (Enterocoelous)",
    segmentation: "Unsegmented",
    skeleton: "Calcareous mesodermal endoskeleton (CaCO₃ ossicles & spines)",
    circulatory: "Water vascular system + reduced hemal system",
    respiratory: "Dermal branchiae (papulae) & tube feet",
    nervous: "Circumoral nerve ring + radial nerves (no central brain)",
    keyInnovation: "Hydraulic water vascular system & pentaradial tube feet",
    featuredSpecimenId: "asterias-rubens",
  },
  {
    no: 9,
    phylum: "Chordata",
    gradeOfOrganization: "Organ-System Grade (Level 6–12)",
    keyIdentifyingCharacteristics:
      "Presence of notochord, dorsal hollow nerve cord, pharyngeal gill slits, and post-anal tail at some life stage.",
    commonExamples: "Rui Fish (Labeo rohita), Tree Frog, King Cobra, Bengal Tiger, Dolphin",
    symmetry: "Bilateral",
    germLayers: "Triploblastic (Deuterostome)",
    coelom: "True Eucoelomate (Enterocoelous)",
    segmentation: "Myotomes, vertebral column & pharyngeal arches",
    skeleton: "Cartilaginous or ossified internal endoskeleton",
    circulatory: "Closed (2-, 3-, or 4-chambered ventral heart)",
    respiratory: "Pharyngeal gills, moist cutaneous skin, or lungs",
    nervous: "Dorsal hollow nerve cord + complex tripartite brain",
    keyInnovation: "Notochord, dorsal hollow nerve cord & vertebrate jaws/limbs",
    featuredSpecimenId: "labeo-rohita",
  },
];

export interface WildlifeCaseStudy {
  id: string;
  title: string;
  species: string;
  scientificName: string;
  discipline: string;
  summary: string;
  keyFindings: string[];
  linkedSpecimenId: string;
}

/**
 * Applied wildlife physiology & conservation research themes referenced from scivisuals.com/zoology
 */
export const WILDLIFE_CASE_STUDIES: WildlifeCaseStudy[] = [
  {
    id: "bear-hibernation-stress",
    title: "Behavioral & Physiological Response of Scandinavian Brown Bears",
    species: "Scandinavian Brown Bear",
    scientificName: "Ursus arctos",
    discipline: "Wildlife Physiology & Ethology",
    summary:
      "Field biologging studies in Scandinavia track how brown bears balance energy conservation during 6-month winter hibernation (heart rate dropping to 8 bpm) and how human/dog encounters elevate acute cortisol and metabolic costs.",
    keyFindings: [
      "Hibernating bears recycle urinary urea via gut microbes, preserving lean muscle mass and bone density without osteoporosis.",
      "Disturbance near dens significantly spikes heart rate and depletes finite autumn lipid reserves needed for nursing winter cubs.",
      "Cranial morphology (sagittal crest + bunodont molars) reflects extreme seasonal shifts from spring predation to autumn berries.",
    ],
    linkedSpecimenId: "ursus-arctos",
  },
  {
    id: "raptor-wing-toxicology",
    title: "Avian Flight Topography & Scavenging Wildlife Lead Toxicology",
    species: "Secretary Bird & Scavenging Raptors",
    scientificName: "Class Aves (Accipitriformes)",
    discipline: "Ornithology & Ecotoxicology",
    summary:
      "Comparative avian anatomy pairs slotted primary flight feathers and unidirectional air-sac respiration with conservation toxicology showing how spent lead-based hunting ammunition fragments poison scavenging eagles, vultures, and bears.",
    keyFindings: [
      "Raptor stomach acid (pH ~1.0–1.5) rapidly dissolves ingested lead bullet shards into neurotoxic bioavailable lead salts.",
      "Slotted primary remiges and the alula minimize wingtip vortex drag during high-altitude thermal scavenging.",
      "Transitioning to non-lead copper ammunition eliminates secondary lead poisoning across scavenging food webs.",
    ],
    linkedSpecimenId: "sagittarius-serpentarius",
  },
  {
    id: "salmonid-bony-adaptation",
    title: "Cold-Water Anadromy & Bony Fish Osmoregulation",
    species: "Dolly Varden Trout",
    scientificName: "Salvelinus malma",
    discipline: "Ichthyology & Physiological Ecology",
    summary:
      "Anadromous char remodel gill chloride cells between freshwater streams and saltwater estuaries while relying on a bony operculum, countercurrent gill exchange, and a hydrostatic swim bladder.",
    keyFindings: [
      "Countercurrent blood flow extracts >80% of dissolved O₂ from cold glacial streams.",
      "The fleshy adipose fin senses pre-caudal turbulence to boost stability in swift rapids.",
      "Bony operculum + gas swim bladder represent major evolutionary leaps beyond cartilaginous sharks.",
    ],
    linkedSpecimenId: "salvelinus-malma",
  },
  {
    id: "foliar-mimicry-mantis",
    title: "Foliar Camouflage & Thoracic Flange Evolution in Shield Mantises",
    species: "Giant Malaysian Shield Mantis",
    scientificName: "Rhombodera basalis",
    discipline: "Entomology & Functional Morphology",
    summary:
      "Detailed anatomical dissection of Rhombodera basalis demonstrates how lateral expansion of the prothoracic pronotum combines with stereoscopic binocular vision and spiked forelegs to create an apex canopy ambush hunter.",
    keyFindings: [
      "Diamond-shaped pronotal flange breaks up the bilateral insect contour against rainforest leaves.",
      "True 3D binocular depth perception computes raptorial foreleg strike timing within ~60 milliseconds.",
      "Contrasts dramatic prothoracic expansion (Mantodea) against enlarged mesothoraxes in flying Diptera and Hymenoptera.",
    ],
    linkedSpecimenId: "rhombodera-basalis",
  },
];
