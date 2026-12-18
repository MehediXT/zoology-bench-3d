import { LevelOfLife, PhylumComparison } from "./types";

export const LEVELS_OF_LIFE: LevelOfLife[] = [
  {
    level: 1,
    id: "atomic-molecular",
    name: "Atoms & Biomolecules",
    scientificDomain: "Biochemistry & Molecular Zoology",
    scaleLabel: "0.1 nm – 10 nm",
    scaleMeters: "10⁻¹⁰ – 10⁻⁸ m",
    color: "#38bdf8",
    summary:
      "Carbon, hydrogen, oxygen, nitrogen, phosphorus, and sulfur assemble into the four macromolecules of animal life: proteins, lipids, carbohydrates, and nucleic acids (DNA/RNA).",
    zoologyExample:
      "Chitin (poly-N-acetylglucosamine) crosslinked with sclerotin proteins forms insect exoskeletons; hemoglobin and hemocyanin bind respiratory O₂.",
    keyProcesses: [
      "DNA replication & transcription",
      "ATP hydrolysis powering muscle myosin",
      "Chitin & collagen biopolymer synthesis",
    ],
    examTakeaway:
      "Chitin is a structural nitrogenous polysaccharide—never confuse it with keratin (a vertebrate fibrous protein).",
    linkedSpecimenId: "eukaryotic-cell",
  },
  {
    level: 2,
    id: "organelle",
    name: "Subcellular Organelles",
    scientificDomain: "Cell Ultrastructure",
    scaleLabel: "20 nm – 5 µm",
    scaleMeters: "10⁻⁸ – 10⁻⁶ m",
    color: "#22d3ee",
    summary:
      "Membrane-bound compartments divide eukaryotic animal cells into specialized metabolic micro-factories for respiration, protein synthesis, and intracellular digestion.",
    zoologyExample:
      "Insect asynchronous flight muscles contain densely packed mitochondria (sarcosomes) occupying up to 40% of muscle fiber volume to sustain 230 Hz wingbeats.",
    keyProcesses: [
      "Oxidative phosphorylation in mitochondria",
      "Protein folding in rough ER & Golgi sorting",
      "Autophagy via hydrolytic lysosomes",
    ],
    examTakeaway:
      "Mitochondria possess double membranes and circular mtDNA—key evidence for the Endosymbiotic Theory.",
    linkedSpecimenId: "eukaryotic-cell",
  },
  {
    level: 3,
    id: "cellular",
    name: "Cells (Fundamental Unit of Life)",
    scientificDomain: "Cytology",
    scaleLabel: "10 µm – 100 µm",
    scaleMeters: "10⁻⁵ – 10⁻⁴ m",
    color: "#34d399",
    summary:
      "The smallest structural and functional unit capable of autonomous life. Animal cells lack cell walls, enabling dynamic phagocytosis, motility, and complex embryonic migration.",
    zoologyExample:
      "Cnidarian cnidocytes fire harpoon-like nematocysts in <700 nanoseconds; giant squid axons and grasshopper escape interneurons conduct rapid action potentials.",
    keyProcesses: [
      "Mitosis & meiotic gametogenesis",
      "Selective transport across phospholipid bilayers",
      "Signal transduction & action potentials",
    ],
    examTakeaway:
      "Animals are multicellular, heterotrophic eukaryotes lacking cell walls and organizing extracellular matrices with collagen.",
    linkedSpecimenId: "eukaryotic-cell",
  },
  {
    level: 4,
    id: "tissue",
    name: "Tissues (Histology)",
    scientificDomain: "Animal Histology",
    scaleLabel: "100 µm – 2 mm",
    scaleMeters: "10⁻⁴ – 10⁻³ m",
    color: "#4ade80",
    summary:
      "Coordinated assemblies of specialized cells and extracellular matrix forming four primary animal tissue classes: Epithelial, Connective, Muscular, and Nervous.",
    zoologyExample:
      "Epithelial epidermis secretes the multilayered arthropod cuticle; striated skeletal muscle drives vertebrate locomotion and insect flight.",
    keyProcesses: [
      "Germinal differentiation (ectoderm, mesoderm, endoderm)",
      "Barrier secretion & selective absorption",
      "Sarcomere actin-myosin contraction",
    ],
    examTakeaway:
      "Sponges (Porifera) lack true tissues (Parazoa); Cnidaria are diploblastic (2 germ layers); Bilateria are triploblastic (3 germ layers).",
    linkedSpecimenId: "aurelia-aurita",
  },
  {
    level: 5,
    id: "organ",
    name: "Organs",
    scientificDomain: "Functional Anatomy",
    scaleLabel: "1 mm – 30 cm",
    scaleMeters: "10⁻³ – 10⁻¹ m",
    color: "#a3e635",
    summary:
      "Discrete anatomical structures uniting multiple tissue types to perform specialized physiological jobs such as photoreception, filtration, pumping, or gas exchange.",
    zoologyExample:
      "The cephalopod camera eye (convergent with vertebrates), insect compound eye (ommatidia), shark ampullae of Lorenzini, and amphibian cutaneous lung.",
    keyProcesses: [
      "Sensory transduction (vision, electroreception, olfaction)",
      "Metabolic filtration (Malpighian tubules vs. nephrons)",
      "Mechanical propulsion & hydrodynamic balance",
    ],
    examTakeaway:
      "Octopus and vertebrate camera eyes are classic analogous structures (convergent evolution); octopus eyes lack a blind spot!",
    linkedSpecimenId: "octopus-vulgaris",
  },
  {
    level: 6,
    id: "organ-system",
    name: "Organ Systems",
    scientificDomain: "Comparative Physiology",
    scaleLabel: "1 cm – 2 m",
    scaleMeters: "10⁻² – 10⁰ m",
    color: "#facc15",
    summary:
      "Integrated multi-organ networks governing circulation, respiration, digestion, excretion, neural integration, immunity, locomotion, and reproduction.",
    zoologyExample:
      "Arthropods use an open circulatory system (hemocoel) + direct tracheal gas exchange, whereas Chordates pair a closed high-pressure vascular loop with gills or lungs.",
    keyProcesses: [
      "Homeostasis & osmoregulation",
      "Open vs. closed hemolymph/blood circulation",
      "Endocrine regulation of ecdysis (ecdysone & JH)",
    ],
    examTakeaway:
      "Toggle X-Ray mode in the 3D Dissection Lab to compare insect dorsal hearts, digestive tracts, and ventral nerve cords with vertebrate systems.",
    linkedSpecimenId: "apis-mellifera",
  },
  {
    level: 7,
    id: "organism",
    name: "Organism (Individual Specimen)",
    scientificDomain: "Organismal Zoology & Morphology",
    scaleLabel: "0.5 mm – 30 m",
    scaleMeters: "10⁻³ – 10¹ m",
    color: "#fb923c",
    summary:
      "A complete living animal integrating all organ systems to survive, forage, evade predators, adapt behaviorally, and pass genes to the next generation.",
    zoologyExample:
      "Explore all 18 full 3D organisms in the Dissection Lab—spanning Cnidaria, Mollusca, Arthropoda, Echinodermata, and Chordata.",
    keyProcesses: [
      "Metamorphosis (holometabolous, hemimetabolous, amphibian)",
      "Thermoregulation (ectothermy vs. endothermy)",
      "Foraging, camouflage, mimicry & migration",
    ],
    examTakeaway:
      "Over 80% of all described animal species are arthropods, and insects alone account for >1 million named species.",
    linkedSpecimenId: "carcharodon-carcharias",
  },
  {
    level: 8,
    id: "population",
    name: "Population",
    scientificDomain: "Population Genetics & Ecology",
    scaleLabel: "10 m – 500 km",
    scaleMeters: "10¹ – 10⁵ m",
    color: "#f97316",
    summary:
      "A localized group of interbreeding individuals of the same species sharing a common gene pool and responding to density-dependent ecological pressures.",
    zoologyExample:
      "A eusocial honey bee colony (up to 60,000 workers) operating as a superorganism, or a migratory locust swarm triggered by serotonin-mediated phase polyphenism.",
    keyProcesses: [
      "Natural selection & genetic drift",
      "r-selected vs. K-selected life histories",
      "Eusocial kin selection (haplodiploidy in Hymenoptera)",
    ],
    examTakeaway:
      "Hymenopteran sisters share 75% of genes on average under haplodiploidy (diploid females, haploid males), favoring altruistic worker castes.",
    linkedSpecimenId: "locusta-migratoria",
  },
  {
    level: 9,
    id: "community",
    name: "Biological Community",
    scientificDomain: "Community Ecology",
    scaleLabel: "100 m – 50 km",
    scaleMeters: "10² – 10⁴ m",
    color: "#fb7185",
    summary:
      "All interacting populations of different species coexisting in a habitat through predation, herbivory, parasitism, competition, and mutualism.",
    zoologyExample:
      "Coral reef and kelp forest webs where starfish act as keystone predators (controlling mussels), sharks regulate mesopredators, and pollinators co-evolve with angiosperms.",
    keyProcesses: [
      "Trophic cascades & keystone species dynamics",
      "Batesian & Müllerian mimicry complexes",
      "Coevolution (angiosperms & insect pollinators)",
    ],
    examTakeaway:
      "Robert Paine coined 'keystone species' by removing Pisaster sea stars from rocky intertidal communities, causing mussel monocultures to collapse diversity.",
    linkedSpecimenId: "asterias-rubens",
  },
  {
    level: 10,
    id: "ecosystem",
    name: "Ecosystem",
    scientificDomain: "Ecosystem Ecology",
    scaleLabel: "1 km – 1,000 km",
    scaleMeters: "10³ – 10⁶ m",
    color: "#e879f9",
    summary:
      "The coupled network of biotic communities interacting with abiotic energy flows (solar radiation) and biogeochemical cycles (water, carbon, nitrogen, phosphorus).",
    zoologyExample:
      "Saproxylic rhinoceros beetles and detritivorous flies recycle dead biomass into soil nitrogen; seagrass-grazing green sea turtles maintain benthic carbon sinks.",
    keyProcesses: [
      "10% trophic energy transfer efficiency",
      "Decomposer nutrient mineralization",
      "Aquatic-terrestrial subsidies (dragonfly naiad emergence)",
    ],
    examTakeaway:
      "Energy flows unidirectionally through ecosystems (sun → producers → consumers → heat), while chemical nutrients cycle continuously.",
    linkedSpecimenId: "chelonia-mydas",
  },
  {
    level: 11,
    id: "biome",
    name: "Biome",
    scientificDomain: "Biogeography",
    scaleLabel: "1,000 km – 10,000 km",
    scaleMeters: "10⁶ – 10⁷ m",
    color: "#a78bfa",
    summary:
      "Major continental or oceanic ecological zones sculpted by climate (temperature, precipitation, salinity, ocean currents) hosting convergent animal adaptations.",
    zoologyExample:
      "Neotropical rainforests (red-eyed tree frogs), pelagic marine zones (great white sharks & moon jellyfish), temperate woodlands (rhino beetles), and migratory flyways (monarchs).",
    keyProcesses: [
      "Latitudinal diversity gradient (tropics hold peak biodiversity)",
      "Altitudinal zonation & thermal niches",
      "Pelagic vs. benthic marine stratification",
    ],
    examTakeaway:
      "Tropical rainforests cover <7% of Earth's land yet harbor over 50% of terrestrial arthropod and amphibian species.",
    linkedSpecimenId: "agalychnis-callidryas",
  },
  {
    level: 12,
    id: "biosphere",
    name: "Biosphere (Planetary Life)",
    scientificDomain: "Global Biodiversity & Conservation Biology",
    scaleLabel: "12,742 km (Earth)",
    scaleMeters: "10⁷ m",
    color: "#60a5fa",
    summary:
      "The entire global sum of all ecosystems—from 11 km deep abyssal trenches to high-altitude aerial plankton—sustained by evolutionary history spanning 3.8 billion years.",
    zoologyExample:
      "Over 1.5 million described animal species (and an estimated 7–10 million total) face Anthropocene habitat loss, climate shifts, and insect population declines.",
    keyProcesses: [
      "Planetary carbon & oxygen regulation",
      "Continental drift & macroevolutionary radiations",
      "Global conservation & biodiversity monitoring",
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
    commonExamples: "Hydra, Moon Jellyfish (Aurelia), Corals, Sea Anemones",
    symmetry: "Radial",
    germLayers: "Diploblastic (Ectoderm + Endoderm + Mesoglea)",
    coelom: "Acoelomate (Coelenteron / gastrovascular cavity)",
    segmentation: "None",
    skeleton: "Hydrostatic mesoglea (or CaCO₃ in stony corals)",
    circulatory: "None (gastrovascular diffusion)",
    respiratory: "Direct cutaneous diffusion",
    nervous: "Diffuse nerve net + marginal rhopalia statocysts",
    keyInnovation: "Cnidoblasts (nematocysts), coelenteron & true tissues",
    featuredSpecimenId: "aurelia-aurita",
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
    commonExamples: "Rohu / Dolly Varden Fish, Tree Frog, Secretary Bird, Brown Bear, Human",
    symmetry: "Bilateral",
    germLayers: "Triploblastic (Deuterostome)",
    coelom: "True Eucoelomate (Enterocoelous)",
    segmentation: "Myotomes, vertebral column & pharyngeal arches",
    skeleton: "Cartilaginous or ossified internal endoskeleton",
    circulatory: "Closed (2-, 3-, or 4-chambered ventral heart)",
    respiratory: "Pharyngeal gills, moist cutaneous skin, or lungs",
    nervous: "Dorsal hollow nerve cord + complex tripartite brain",
    keyInnovation: "Notochord, dorsal hollow nerve cord & vertebrate jaws/limbs",
    featuredSpecimenId: "salvelinus-malma",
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
