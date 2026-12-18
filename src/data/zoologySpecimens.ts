import { ZoologySpecimen } from "./types";

export const ZOOLOGY_SPECIMENS: ZoologySpecimen[] = [
  {
    id: "pandinus-imperator",
    commonName: "Emperor Scorpion",
    scientificName: "Pandinus imperator",
    category: "Invertebrates",
    accentColor: "#14b8a6",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Arachnida",
      order: "Scorpiones",
      family: "Scorpionidae",
      genus: "Pandinus",
      species: "P. imperator",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Chelicerae (Pincer-like Jaws)",
    wingType: "Apterous (Wingless Arachnid)",
    respiratorySystem: "4 Pairs of Ventral Book Lungs",
    circulatorySystem: "Open (Hemocyanin-Based Hemolymph)",
    skeletonType: "UV-Fluorescent Chitinous Exoskeleton",
    averageLengthMm: "180–200 mm",
    habitat: "West African tropical rainforest floors & termite burrows",
    ecologicalRole:
      "Nocturnal burrowing predator controlling large forest arthropods; iconic Chelicerate body plan.",
    diagnosticTraits: [
      "Two tagmata (prosoma/cephalothorax + opisthosoma) instead of an insect's three",
      "Four pairs of walking legs (8 legs) + enlarged chelate pedipalps (pincers) + zero antennae",
      "Segmented metasoma (tail) ending in a venomous telson and curved aculeus (stinger)",
      "Beta-carboline cuticle compounds glow vibrant cyan-green under ultraviolet light",
    ],
    lifeCycle: [
      {
        stage: "Viviparous Birth (Scorplings)",
        duration: "7–9 months gestation",
        description:
          "Gives live birth to soft white scorplings that immediately climb onto the mother's armored back.",
      },
      {
        stage: "Juvenile Instars",
        duration: "1–2 years (6–7 molts)",
        description:
          "After first molt, young disperse to excavate burrows and hunt small invertebrates.",
      },
      {
        stage: "Adult Arachnid",
        duration: "6–8 years",
        description:
          "Performs elaborate 'promenade à deux' courtship dance to deposit a spermatophore.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.0, 2.7, 3.8], target: [0, 0.15, 0] },
      head: { position: [1.6, 1.2, 3.1], target: [0, 0.1, 1.35] },
      thorax: { position: [2.4, 1.6, 1.2], target: [0, 0.1, 0.2] },
      abdomen: { position: [2.6, 2.0, -2.5], target: [0, 0.85, -1.1] },
      dorsal: { position: [0.05, 5.6, 0.1], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -4.0, 1.4], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "sc-prosoma",
        meshId: "prosoma",
        name: "Prosoma (Cephalothorax)",
        scientificTerm: "Carapace / Prosoma",
        region: "Head",
        position: [0, 0.18, 0.85],
        cameraOffset: [1.4, 0.9, 1.3],
        summary:
          "Fused anterior shield carrying median and lateral simple eyes, chelicerae, pedipalps, and all 8 walking legs.",
        physiologicalFunction:
          "Houses the synganglion brain and anchors massive chela-closing musculature.",
        examNotes:
          "Key Arachnid vs. Insect distinction: Arachnids have 2 tagmata, 8 legs, NO antennae, and NO wings.",
      },
      {
        id: "sc-pedipalps",
        meshId: "pedipalps",
        name: "Chelate Pedipalps (Pincers)",
        scientificTerm: "Pedipalpi & Chelae",
        region: "Head",
        position: [1.05, 0.14, 1.65],
        cameraOffset: [1.5, 0.9, 1.5],
        summary:
          "Massive, heavily armored claws covered in vibration-sensing trichobothria hairs.",
        physiologicalFunction:
          "Crushes large beetle and termite prey mechanically—allowing Emperor Scorpions to rely less on lethal neurotoxic venom.",
        examNotes:
          "Rule of thumb in Scorpiones: huge heavy pincers + thick tail usually indicates milder venom than thin pincers + thick tail.",
      },
      {
        id: "sc-chelicerae",
        meshId: "chelicerae",
        name: "Chelicerae (Pincer Jaws)",
        scientificTerm: "Chelicerae",
        region: "Head",
        position: [0, 0.08, 1.48],
        cameraOffset: [1.0, 0.5, 1.1],
        summary:
          "Paired miniature anterior jaws that tear prey into tiny pieces for pre-oral enzymatic digestion.",
        physiologicalFunction:
          "Scorpions liquefy prey tissues externally with digestive enzymes before sucking up the broth.",
        examNotes:
          "Subphylum Chelicerata (scorpions, spiders, horseshoe crabs, ticks) is named after these fang/pincer mouthparts.",
      },
      {
        id: "sc-legs",
        meshId: "legs",
        name: "Eight Walking Legs",
        scientificTerm: "Pedes (4 Pairs)",
        region: "Thorax",
        position: [1.05, -0.35, 0.3],
        cameraOffset: [1.6, 0.5, 1.2],
        summary:
          "Four pairs of articulated sclerotized walking limbs bearing sensitive tarsal vibration slits.",
        physiologicalFunction:
          "Detects tiny substrate ripples from walking insects up to 30 cm away in pitch darkness.",
        examNotes:
          "All four leg pairs attach to the prosoma (cephalothorax).",
      },
      {
        id: "sc-mesosoma",
        meshId: "mesosoma",
        name: "Segmented Mesosoma",
        scientificTerm: "Mesosoma (Preabdomen)",
        region: "Abdomen",
        position: [0, 0.16, -0.35],
        cameraOffset: [1.8, 1.0, -0.5],
        summary:
          "Broad 7-segmented armored mid-body housing the heart, hepatopancreas, and ventral book lungs + pectines.",
        physiologicalFunction:
          "Ventrally bears comb-like pectines that brush the soil to chemically 'taste' terrain and pheromones.",
        examNotes:
          "Book lungs are stacked hemolymph-filled respiratory lamellae resembling pages of a book.",
      },
      {
        id: "sc-metasoma",
        meshId: "metasoma",
        name: "Curved Metasoma (Tail)",
        scientificTerm: "Metasoma (Postabdomen)",
        region: "Abdomen",
        position: [0, 0.85, -1.55],
        cameraOffset: [1.8, 0.9, -1.2],
        summary:
          "Five arched, muscular post-abdominal segments whipping forward over the dorsal carapace.",
        physiologicalFunction:
          "Positions the venomous stinger rapidly in defensive or subduing strikes.",
        examNotes:
          "Anatomically, the scorpion's 'tail' is the posterior half of its abdomen (anus opens at segment 5).",
      },
      {
        id: "sc-telson",
        meshId: "telson",
        name: "Venomous Telson & Aculeus",
        scientificTerm: "Telson (Vesicle & Aculeus)",
        region: "Abdomen",
        position: [0, 1.52, -0.82],
        cameraOffset: [1.3, 0.8, 0.9],
        summary:
          "Bulbous crimson-amber venom vesicle tipped with a razor-sharp curved needle (aculeus).",
        physiologicalFunction:
          "Twin paired venom glands inject peptide toxins (imperatoxins) to paralyze struggling prey.",
        examNotes:
          "The telson is a post-anal terminal segment, not a true somite.",
      },
      {
        id: "sc-internal-heart",
        meshId: "dorsal_vessel",
        name: "Dorsal Tubular Heart & Book Lungs",
        scientificTerm: "Cor & Pulmones Libriformes",
        region: "Internal",
        position: [0, 0.18, -0.2],
        cameraOffset: [1.6, 0.9, -0.4],
        summary:
          "Seven-chambered dorsal heart pumping copper-based blue hemocyanin hemolymph through book lungs.",
        physiologicalFunction:
          "Unlike insects, arachnid hemolymph DOES carry oxygen using copper-containing hemocyanin!",
        examNotes:
          "Major exam contrast: Insect hemolymph has no O₂ pigment; Arachnid & Crustacean hemolymph uses blue hemocyanin.",
      },
    ],
  },

  {
    id: "octopus-vulgaris",
    commonName: "Common Octopus",
    scientificName: "Octopus vulgaris",
    category: "Invertebrates",
    accentColor: "#ec4899",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Mollusca",
      class: "Cephalopoda",
      order: "Octopoda",
      family: "Octopodidae",
      genus: "Octopus",
      species: "O. vulgaris",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Chitinous Parrot-Like Beak & Radula",
    wingType: "Hydrodynamic Mantle & Jet Siphon",
    respiratorySystem: "Paired Ctenidia (Gills) inside Mantle Cavity",
    circulatorySystem: "Closed — 3 Hearts (2 Branchial + 1 Systemic)",
    skeletonType: "Hydrostatic Muscular Skeleton (Shell Lost)",
    averageLengthMm: "600–1,000 mm arm span",
    habitat: "Coastal rocky reefs, kelp beds, and benthic crevices worldwide",
    ecologicalRole:
      "Hyper-intelligent benthic predator famous for rapid chromatophore camouflage and tool use.",
    diagnosticTraits: [
      "Three hearts + closed circulatory system using copper-rich blue hemocyanin",
      "Two-thirds of its ~500 million neurons reside inside its eight semi-autonomous arms",
      "Instantaneous neural control over millions of skin chromatophores, iridophores, and papillae",
      "Camera-type eyes with horizontal pupils and NO vertebrate-style optic blind spot",
    ],
    lifeCycle: [
      {
        stage: "Brooded Egg Festoons",
        duration: "4–8 weeks",
        description:
          "Mother attaches 100,000+ translucent rice-like eggs to a den ceiling, aerating them until death (semelparity).",
      },
      {
        stage: "Paralarva",
        duration: "1–2 months",
        description:
          "Planktonic miniature octopus drifting in surface currents while hunting tiny copepods.",
      },
      {
        stage: "Benthic Adult",
        duration: "1–2 years",
        description:
          "Solitary, fast-growing predator with rapid problem-solving and spatial memory.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.0, 2.5, 4.0], target: [0, 0.2, 0] },
      head: { position: [1.8, 1.2, 2.4], target: [0, 0.35, 0.4] },
      thorax: { position: [2.2, 1.8, -1.8], target: [0, 1.0, -0.5] },
      abdomen: { position: [2.8, 0.7, 2.6], target: [0, -0.35, 0.6] },
      dorsal: { position: [0.05, 5.4, 0.2], target: [0, 0.2, 0] },
      ventral: { position: [0.2, -3.6, 1.8], target: [0, -0.2, 0] },
    },
    parts: [
      {
        id: "oc-mantle",
        meshId: "mantle",
        name: "Muscular Mantle",
        scientificTerm: "Pallium (Visceral Mass)",
        region: "Thorax",
        position: [0, 1.08, -0.45],
        cameraOffset: [1.8, 1.0, -1.2],
        summary:
          "Bulbous, shell-less muscular sac housing all vital organs—three hearts, gills, digestive gland, and ink sac.",
        physiologicalFunction:
          "Expands to draw oxygenated seawater over the ctenidia, then contracts powerfully to blast water through the siphon for jet propulsion.",
        examNotes:
          "Octopuses secondarily lost the ancestral molluscan shell, allowing them to squeeze through any gap wider than their hard beak.",
      },
      {
        id: "oc-eyes",
        meshId: "eyes",
        name: "Camera-Type Eyes",
        scientificTerm: "Oculi",
        region: "Head",
        position: [0.46, 0.56, 0.38],
        cameraOffset: [1.2, 0.6, 1.2],
        summary:
          "High-acuity lens eyes with horizontal bar-shaped pupils kept level via statocysts regardless of body tilt.",
        physiologicalFunction:
          "Focuses by moving the rigid lens forward/backward; photoreceptors face the light directly, eliminating any blind spot.",
        examNotes:
          "Textbook example of convergent evolution with vertebrate eyes (same optical design, independent embryonic origins).",
      },
      {
        id: "oc-siphon",
        meshId: "siphon",
        name: "Jet-Propulsion Siphon",
        scientificTerm: "Hyponome / Funnel",
        region: "Head",
        position: [0.48, 0.32, -0.28],
        cameraOffset: [1.3, 0.5, -0.8],
        summary:
          "Steerable muscular exhaust nozzle projecting from the side of the mantle opening.",
        physiologicalFunction:
          "Directs pressurized water jets for rapid predator escape and expels melanin-rich decoy ink clouds.",
        examNotes:
          "Homologous to part of the ancestral molluscan muscular foot!",
      },
      {
        id: "oc-arms",
        meshId: "arms",
        name: "Eight Muscular Arms",
        scientificTerm: "Brachia (Muscular Hydrostats)",
        region: "Abdomen",
        position: [1.35, -0.35, 0.85],
        cameraOffset: [1.9, 1.0, 1.5],
        summary:
          "Eight infinitely flexible boneless limbs controlled by independent axial nerve cords.",
        physiologicalFunction:
          "Operates as a muscular hydrostat (constant-volume muscle compression) enabling bending, stiffening, and regeneration.",
        examNotes:
          "Octopuses have 8 ARMS (suckers along entire length); squids have 8 arms + 2 longer feeding TENTACLES.",
      },
      {
        id: "oc-suckers",
        meshId: "suckers",
        name: "Chemosensory Suckers",
        scientificTerm: "Acetabula",
        region: "Abdomen",
        position: [0.95, -0.58, 1.25],
        cameraOffset: [1.4, 0.4, 1.3],
        summary:
          "Double rows of ~240 muscular suction cups per arm packed with millions of touch-taste receptors.",
        physiologicalFunction:
          "Simultaneously grips slippery prey with strong vacuum seal and chemically tastes crevices without seeing inside.",
        examNotes:
          "Special skin chemical cues prevent an octopus's own suckers from sticking to its own body.",
      },
      {
        id: "oc-beak",
        meshId: "beak",
        name: "Chitinous Beak & Radula",
        scientificTerm: "Rostrum & Radula",
        region: "Head",
        position: [0, -0.18, 0.25],
        cameraOffset: [1.2, -0.6, 1.2],
        summary:
          "Razor-sharp dark beak located at the center of the arm web, paired with a toothed radula.",
        physiologicalFunction:
          "Cracks crab carapaces and drills tiny holes into clam shells to inject paralytic cephalotoxin saliva.",
        examNotes:
          "The beak is the ONLY rigid hard part in an octopus's entire body.",
      },
      {
        id: "oc-three-hearts",
        meshId: "dorsal_vessel",
        name: "Three Hearts & Branchial Loop",
        scientificTerm: "Cor Systemicum & Corda Branchialia",
        region: "Internal",
        position: [0, 0.92, -0.45],
        cameraOffset: [1.5, 0.7, -0.9],
        summary:
          "Two gill (branchial) hearts pump deoxygenated blue blood across the gills; one systemic heart drives blood to the body.",
        physiologicalFunction:
          "Maintains high metabolic pressure necessary for active cephalopod hunting.",
        examNotes:
          "Cephalopoda is the ONLY molluscan class with a fully CLOSED circulatory system.",
      },
      {
        id: "oc-brain",
        meshId: "ventral_nerve_cord",
        name: "Donut-Shaped Brain & Optic Lobes",
        scientificTerm: "Cerebrum Circumoesophageale",
        region: "Internal",
        position: [0, 0.56, 0.12],
        cameraOffset: [1.3, 0.5, 1.0],
        summary:
          "Large multi-lobed central brain encircling the esophagus, flanked by massive optic lobes.",
        physiologicalFunction:
          "Coordinates observational learning, spatial maps, and instant body-wide camouflage patterns.",
        examNotes:
          "Because the esophagus passes straight through the brain, octopuses must shred food carefully with their beak.",
      },
    ],
  },

  {
    id: "aurelia-aurita",
    commonName: "Moon Jellyfish",
    scientificName: "Aurelia aurita",
    category: "Invertebrates",
    accentColor: "#818cf8",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Cnidaria",
      class: "Scyphozoa",
      order: "Semaeostomeae",
      family: "Ulmaridae",
      genus: "Aurelia",
      species: "A. aurita",
    },
    metamorphosis: "Planula-Medusa Cycle",
    symmetry: "Radial",
    mouthparts: "Manubrium & Frilled Oral Arms",
    wingType: "Pulsating Mesogleal Umbrella Bell",
    respiratorySystem: "Direct Cutaneous Diffusion",
    circulatorySystem: "Gastrovascular Canal Network (No Blood)",
    skeletonType: "Elastic Gelatinous Mesoglea (Hydrostatic)",
    averageLengthMm: "250–400 mm bell diameter",
    habitat: "Temperate & tropical coastal pelagic oceans globally",
    ecologicalRole:
      "Gelatinous zooplanktivore illustrating diploblastic radial symmetry and metagenesis (polyp ↔ medusa).",
    diagnosticTraits: [
      "True radial (tetramerous 4-part) symmetry with NO head, brain, heart, or blood",
      "Diploblastic tissue grade: outer epidermis + inner gastrodermis sandwiching translucent mesoglea",
      "Four distinctive clover-shaped pink/violet horseshoe gonads visible through the clear bell",
      "Marginal stinging tentacles armed with explosive microscopic cnidocytes (nematocysts)",
    ],
    lifeCycle: [
      {
        stage: "Planula Larva",
        duration: "2–7 days",
        description:
          "Ciliated microscopic larva swims to the seafloor and settles onto hard rock.",
      },
      {
        stage: "Sessile Scyphistoma Polyp",
        duration: "Months – Years",
        description:
          "Tiny anemone-like polyp that buds asexually and undergoes transverse fission (strobilation).",
      },
      {
        stage: "Ephyra Larva",
        duration: "3–6 weeks",
        description:
          "Star-shaped juvenile medusa pulsing free from the strobila stack into open water.",
      },
      {
        stage: "Adult Medusa",
        duration: "6–12 months",
        description:
          "Sexually reproducing translucent bell releasing gametes into coastal currents.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.8, 1.8, 3.8], target: [0, 0.2, 0] },
      head: { position: [2.2, 2.2, 2.2], target: [0, 1.0, 0] },
      thorax: { position: [2.4, 0.8, 2.4], target: [0, 0.35, 0] },
      abdomen: { position: [2.5, -0.5, 2.5], target: [0, -0.7, 0] },
      dorsal: { position: [0.05, 4.8, 0.05], target: [0, 0.5, 0] },
      ventral: { position: [0.2, -3.8, 1.2], target: [0, 0.2, 0] },
    },
    parts: [
      {
        id: "jf-bell",
        meshId: "bell",
        name: "Translucent Umbrella Bell",
        scientificTerm: "Exumbrella & Mesoglea",
        region: "Head",
        position: [0, 1.15, 0],
        cameraOffset: [2.1, 1.2, 2.1],
        summary:
          "Saucer-shaped gelatinous dome composed of ~95% water bound inside elastic collagenous mesoglea.",
        physiologicalFunction:
          "Coronal swimming muscles contract the bell margin while elastic mesoglea recoils passively—making jellyfish the most energy-efficient swimmers on Earth!",
        examNotes:
          "Mesoglea is an acellular gelatinous matrix between ectoderm and endoderm (diploblastic).",
      },
      {
        id: "jf-gonads",
        meshId: "gonads",
        name: "Four Horseshoe Gonads",
        scientificTerm: "Gonades Tetramerae",
        region: "Internal",
        position: [0.42, 0.92, 0.42],
        cameraOffset: [1.5, 1.2, 1.5],
        summary:
          "Four luminous pink-violet C-shaped reproductive rings arranged in 4-fold symmetry around the stomach.",
        physiologicalFunction:
          "Produces eggs or sperm released directly into the gastrovascular cavity and out through the mouth.",
        examNotes:
          "The signature 4-leaf-clover rings instantly identify Aurelia aurita in marine zoology exams.",
      },
      {
        id: "jf-oral-arms",
        meshId: "oral_arms",
        name: "Four Frilled Oral Arms",
        scientificTerm: "Brachia Oralia",
        region: "Thorax",
        position: [0.28, -0.25, 0.28],
        cameraOffset: [1.6, 0.3, 1.6],
        summary:
          "Four ribbon-like, ruffled mucous curtains trailing from the central mouth (manubrium).",
        physiologicalFunction:
          "Ciliated grooves sweep trapped copepods and plankton upward into the central gastrovascular cavity.",
        examNotes:
          "Incomplete digestive tract: a single central opening serves as both mouth and anus!",
      },
      {
        id: "jf-tentacles",
        meshId: "tentacles",
        name: "Marginal Nematocyst Tentacles",
        scientificTerm: "Tentacula Marginalia",
        region: "Abdomen",
        position: [1.28, 0.15, 0.1],
        cameraOffset: [1.8, 0.4, 1.6],
        summary:
          "Delicate curtain of fine trailing filaments lining the bell rim, studded with stinging cnidocytes.",
        physiologicalFunction:
          "Discharges microscopic pressurized nematocyst harpoons in <700 nanoseconds upon prey contact.",
        examNotes:
          "Cnidocytes are the defining synapomorphy of Phylum Cnidaria ('stinging nettle').",
      },
      {
        id: "jf-rhopalia",
        meshId: "rhopalia",
        name: "Marginal Rhopalia (Sense Clubs)",
        scientificTerm: "Rhopalia (Statocysts & Ocelli)",
        region: "Head",
        position: [1.34, 0.56, 0],
        cameraOffset: [1.3, 0.4, 1.2],
        summary:
          "Eight tiny sensory pockets spaced evenly around the bell rim housing gravity statocysts and light-sensing ocelli.",
        physiologicalFunction:
          "Acts as decentralized pacemakers keeping the bell upright and coordinating rhythmic pulsing via the diffuse nerve net.",
        examNotes:
          "Cnidarians have no central brain—only a bidirectional diffuse nerve net plus marginal rhopalia pacemakers.",
      },
      {
        id: "jf-gastrovascular",
        meshId: "digestive_tract",
        name: "Gastrovascular Cavity & Radial Canals",
        scientificTerm: "Coelenteron",
        region: "Internal",
        position: [0, 0.78, 0],
        cameraOffset: [1.5, 0.8, 1.5],
        summary:
          "Four central gastric pouches branching into radiating nutrient-distributing canals across the bell.",
        physiologicalFunction:
          "Performs both digestion AND circulation—delivering absorbed nutrients to every cell by diffusion.",
        examNotes:
          "This dual-purpose cavity gives Cnidaria their older phylum name 'Coelenterata'.",
      },
    ],
  },

  {
    id: "asterias-rubens",
    commonName: "Common Starfish",
    scientificName: "Asterias rubens",
    category: "Invertebrates",
    accentColor: "#fb7185",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Echinodermata",
      class: "Asteroidea",
      order: "Forcipulatida",
      family: "Asteriidae",
      genus: "Asterias",
      species: "A. rubens",
    },
    metamorphosis: "Planula-Medusa Cycle",
    symmetry: "Pentaradial",
    mouthparts: "Eversible Cardiac Stomach",
    wingType: "Hydraulic Tube Feet (Water Vascular System)",
    respiratorySystem: "Dermal Branchiae (Skin Gills) & Tube Feet",
    circulatorySystem: "Water Vascular System & Reduced Hemal System",
    skeletonType: "Calcareous Endoskeleton (CaCO₃ Ossicles)",
    averageLengthMm: "100–300 mm diameter",
    habitat: "Rocky intertidal zones, mussel beds, and benthic marine shelves",
    ecologicalRole:
      "Keystone benthic predator keeping mussel populations in check and preserving rocky-shore biodiversity.",
    diagnosticTraits: [
      "Secondary pentaradial (5-armed) adult symmetry evolving from a bilaterally symmetrical bipinnaria larva",
      "Deuterostome phylum—evolutionarily closer to humans (Chordata) than to insects or octopuses!",
      "Hydraulic Water Vascular System powering hundreds of ventral suctioning tube feet (podia)",
      "Everts its cardiac stomach straight out through its mouth to digest bivalves inside their own shells",
    ],
    lifeCycle: [
      {
        stage: "Broadcast Spawning",
        duration: "Hours – Days",
        description:
          "Millions of eggs and sperm released into seawater for external fertilization.",
      },
      {
        stage: "Bipinnaria & Brachiolaria Larva",
        duration: "3–8 weeks",
        description:
          "Free-swimming BILATERALLY symmetrical planktonic larva proving echinoderms evolved from bilateral ancestors.",
      },
      {
        stage: "Benthic Adult Sea Star",
        duration: "5–10 years",
        description:
          "Undergoes dramatic metamorphosis into a pentaradial predator capable of regenerating entire lost arms.",
      },
    ],
    cameraPresets: {
      whole: { position: [0.4, 3.6, 3.2], target: [0, 0.0, 0] },
      head: { position: [0.2, 2.2, 1.4], target: [0, 0.25, 0] },
      thorax: { position: [2.2, 1.8, 1.8], target: [0.9, 0.1, 0.5] },
      abdomen: { position: [0.2, -3.1, 1.5], target: [0, -0.1, 0] },
      dorsal: { position: [0.05, 4.8, 0.05], target: [0, 0, 0] },
      ventral: { position: [0.05, -4.4, 0.1], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "st-disc",
        meshId: "central_disc",
        name: "Central Aboral Disc",
        scientificTerm: "Discus Centralis",
        region: "Head",
        position: [0, 0.34, 0],
        cameraOffset: [1.3, 1.4, 1.3],
        summary:
          "Spiny dorsal hub housing the pyloric stomach, dorsal anus, and central ring canal.",
        physiologicalFunction:
          "Coordinates arm regeneration—any severed arm retaining part of the central disc can regenerate a complete starfish!",
        examNotes:
          "Echinoderms have an ORAL (underside/mouth) and ABORAL (top) surface rather than anterior/posterior ends.",
      },
      {
        id: "st-madreporite",
        meshId: "madreporite",
        name: "Madreporite (Sieve Plate)",
        scientificTerm: "Madreporita",
        region: "Head",
        position: [0.24, 0.36, 0.16],
        cameraOffset: [0.9, 1.0, 0.9],
        summary:
          "Off-center calcareous button-like filter plate on the aboral surface.",
        physiologicalFunction:
          "Draws filtered seawater down the stone canal into the hydraulic Water Vascular System to equalize pressure.",
        examNotes:
          "Subtle off-center placement of the madreporite slightly breaks perfect 5-fold symmetry.",
      },
      {
        id: "st-arms",
        meshId: "rays",
        name: "Five Pentaradial Arms (Rays)",
        scientificTerm: "Brachia (Ossicle Endoskeleton)",
        region: "Thorax",
        position: [1.28, 0.12, 0.42],
        cameraOffset: [1.6, 1.3, 1.5],
        summary:
          "Five tapering arms reinforced by interlocking mesodermal calcium carbonate plates (ossicles) and dermal spines.",
        physiologicalFunction:
          "Each arm contains duplicate pyloric digestive caeca, gonads, radial nerve, and radial water canal.",
        examNotes:
          "Phylum name Echinodermata means 'spiny-skinned'; ossicles form a true internal endoskeleton covered by epidermis.",
      },
      {
        id: "st-eyespot",
        meshId: "eyespot",
        name: "Terminal Arm Eyespots",
        scientificTerm: "Ocelli Terminales",
        region: "Head",
        position: [0, 0.12, 1.98],
        cameraOffset: [1.0, 0.8, 1.1],
        summary:
          "Light-sensing red ocellus perched at the very tip of each of the five arms.",
        physiologicalFunction:
          "Form crude low-resolution spatial images helping the starfish orient toward dark rocky reefs.",
        examNotes:
          "A starfish has five simple eyes—one on every arm tip!",
      },
      {
        id: "st-tube-feet",
        meshId: "tube_feet",
        name: "Hydraulic Tube Feet",
        scientificTerm: "Podia & Ampullae",
        region: "Abdomen",
        position: [0.85, -0.22, 0.25],
        cameraOffset: [1.5, -1.2, 1.4],
        summary:
          "Hundreds of fluid-driven suction feet arranged in rows along the ventral ambulacral grooves.",
        physiologicalFunction:
          "Internal muscular bulbs (ampullae) pump water into tube feet to extend them, prying open stubborn mussel shells through relentless hydraulic leverage.",
        examNotes:
          "Tube feet serve three functions: locomotion, prey opening, and respiratory gas exchange.",
      },
      {
        id: "st-water-vascular",
        meshId: "dorsal_vessel",
        name: "Water Vascular System",
        scientificTerm: "Systema Aquosum",
        region: "Internal",
        position: [0, 0.14, 0],
        cameraOffset: [1.5, 1.6, 1.5],
        summary:
          "Unique coelomic hydraulic network: Madreporite → Stone Canal → Ring Canal → 5 Radial Canals → Ampullae & Podia.",
        physiologicalFunction:
          "Replaces muscular limbs with precision hydraulic pressure.",
        examNotes:
          "Memorize the exact hydraulic flow path—guaranteed exam question in Invertebrate Zoology!",
      },
      {
        id: "st-stomach",
        meshId: "digestive_tract",
        name: "Eversible Cardiac Stomach & Caeca",
        scientificTerm: "Ventriculus Cardiacus & Caeca Pylorica",
        region: "Internal",
        position: [0.55, 0.12, 0.18],
        cameraOffset: [1.5, 1.5, 1.4],
        summary:
          "Two-part stomach connected to paired green digestive glands filling all five arms.",
        physiologicalFunction:
          "Pushes the cardiac stomach through a 0.1 mm crack in a clam shell to digest the prey externally.",
        examNotes:
          "Allows sea stars to consume bivalves far larger than their tiny oral mouth opening.",
      },
    ],
  },

  {
    id: "carcharodon-carcharias",
    commonName: "Great White Shark",
    scientificName: "Carcharodon carcharias",
    category: "Vertebrates",
    accentColor: "#64748b",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Chondrichthyes",
      order: "Lamniformes",
      family: "Lamnidae",
      genus: "Carcharodon",
      species: "C. carcharias",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Conveyor-Belt Serrated Polyphyodont Teeth",
    wingType: "Hydrofoil Pectoral, Dorsal & Lunate Caudal Fins",
    respiratorySystem: "5 Pairs of Uncovered Pharyngeal Gill Slits (Ram Ventilation)",
    circulatorySystem: "Closed — 2-Chambered Heart + Rete Mirabile Endothermy",
    skeletonType: "Flexible Cartilaginous Endoskeleton (No True Bone)",
    averageLengthMm: "4,500–6,000 mm",
    habitat: "Coastal & pelagic temperate oceans worldwide",
    ecologicalRole:
      "Apex marine vertebrate predator maintaining balanced trophic cascades across pelagic & pinniped ecosystems.",
    diagnosticTraits: [
      "Cartilaginous skeleton (Chondrichthyes) and dermal denticle (placoid scale) skin reducing hydrodynamic drag",
      "Ampullae of Lorenzini on the snout detect micro-volt bioelectric fields from beating prey hearts",
      "Countershading coloration (slate-gray dorsum, bright white ventrum) for pelagic camouflage",
      "Regional endothermy via countercurrent heat exchangers (rete mirabile) warms swimming muscles",
    ],
    lifeCycle: [
      {
        stage: "Ovoviviparous Gestation",
        duration: "11–18 months",
        description:
          "Embryos hatch inside the uterus and practice intrauterine oophagy (feeding on unfertilized eggs).",
      },
      {
        stage: "Juvenile Pup",
        duration: "12–15 years",
        description:
          "Born independent at 1.2–1.5 m long; feeds primarily on bony fish and rays in coastal nurseries.",
      },
      {
        stage: "Apex Adult",
        duration: "40–70+ years",
        description:
          "Transitions to energy-dense marine mammals and performs transoceanic migrations.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.2, 1.8, 3.8], target: [0, 0.15, 0] },
      head: { position: [2.0, 0.9, 2.8], target: [0, 0.15, 1.65] },
      thorax: { position: [2.8, 1.6, 1.2], target: [0, 0.35, 0.2] },
      abdomen: { position: [3.2, 1.2, -3.2], target: [0, 0.2, -1.75] },
      dorsal: { position: [0.05, 5.6, 0.1], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -3.8, 1.4], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "sh-snout",
        meshId: "snout",
        name: "Snout & Ampullae of Lorenzini",
        scientificTerm: "Rostrum & Electroreceptors",
        region: "Head",
        position: [0, 0.18, 2.25],
        cameraOffset: [1.5, 0.7, 1.5],
        summary:
          "Conical torpedo snout peppered with jelly-filled electroreceptive pores.",
        physiologicalFunction:
          "Detects electric fields as faint as 5 nanovolts/cm emitted by hidden prey muscles and Earth's geomagnetic field.",
        examNotes:
          "Ampullae of Lorenzini are modified lateral-line mechanoreceptors unique to cartilaginous fishes.",
      },
      {
        id: "sh-jaws",
        meshId: "jaws",
        name: "Protrusible Serrated Jaws",
        scientificTerm: "Palatoquadrate & Meckel's Cartilage",
        region: "Head",
        position: [0, -0.18, 1.72],
        cameraOffset: [1.4, 0.2, 1.5],
        summary:
          "Unhinged cartilaginous jaws lined with conveyor-belt rows of triangular serrated teeth.",
        physiologicalFunction:
          "Upper jaw detaches from the cranium and thrusts forward during a bite; lost teeth replace continuously throughout life (polyphyodonty).",
        examNotes:
          "Shark teeth are evolutionarily enlarged dermal denticles (placoid scales) rather than rooted jawbone teeth.",
      },
      {
        id: "sh-gills",
        meshId: "gills",
        name: "Five Pharyngeal Gill Slits",
        scientificTerm: "Fissurae Branchiales",
        region: "Head",
        position: [0.54, 0.08, 1.02],
        cameraOffset: [1.4, 0.5, 1.0],
        summary:
          "Five vertical uncovered gill openings lacking the bony operculum found in Osteichthyes.",
        physiologicalFunction:
          "Great whites are obligate ram ventilators—they must swim continuously to force oxygenated water across countercurrent gill lamellae.",
        examNotes:
          "Exposed gill slits (Chondrichthyes) vs. single bony operculum flap (Osteichthyes) is a staple vertebrate exam question.",
      },
      {
        id: "sh-dorsal-fin",
        meshId: "dorsal_fin",
        name: "First Dorsal Fin",
        scientificTerm: "Pinna Dorsalis",
        region: "Thorax",
        position: [0, 1.05, 0.15],
        cameraOffset: [2.0, 1.1, 1.2],
        summary:
          "Iconic tall, swept triangular keel fin stabilized by flexible ceratotrichia fin rays.",
        physiologicalFunction:
          "Prevents lateral rolling and acts as an anti-yaw stabilizer during tight high-speed turns.",
        examNotes:
          "Unlike bony fish fins supported by bony lepidotrichia, shark fins are stiffened by collagenous ceratotrichia.",
      },
      {
        id: "sh-pectoral-fins",
        meshId: "pectoral_fins",
        name: "Hydrofoil Pectoral Fins",
        scientificTerm: "Pinnae Pectorales",
        region: "Thorax",
        position: [1.25, -0.25, 0.45],
        cameraOffset: [2.0, 0.8, 1.5],
        summary:
          "Long swept airplane-wing fins providing dynamic hydrodynamic lift.",
        physiologicalFunction:
          "Because sharks lack a gas-filled swim bladder, forward thrust across these pectoral wings + a huge oil-rich liver keeps them from sinking.",
        examNotes:
          "Squalene oil inside the shark's massive bilobed liver provides static buoyancy instead of a bony fish's swim bladder.",
      },
      {
        id: "sh-lateral-line",
        meshId: "lateral_line",
        name: "Lateral Line System",
        scientificTerm: "Linea Lateralis",
        region: "Abdomen",
        position: [0.52, 0.16, -0.45],
        cameraOffset: [1.8, 0.6, -0.3],
        summary:
          "Fluid-filled sensory canal running along both flanks lined with hair-cell neuromasts.",
        physiologicalFunction:
          "Feels low-frequency hydrodynamic pressure waves and struggling vibrations from hundreds of meters away ('distant touch').",
        examNotes:
          "Homologous sensory hair cells later evolved into the tetrapod inner ear cochlea!",
      },
      {
        id: "sh-caudal-fin",
        meshId: "caudal_fin",
        name: "Crescentic Caudal Fin",
        scientificTerm: "Pinna Caudalis (Heterocercal)",
        region: "Abdomen",
        position: [0, 0.22, -2.45],
        cameraOffset: [2.2, 0.9, -1.6],
        summary:
          "Powerful crescent-shaped (lunate) tail fin supported by an upturned vertebral column (heterocercal).",
        physiologicalFunction:
          "Generates explosive bursts up to 56 km/h capable of launching a 2-ton shark completely clear of the ocean.",
        examNotes:
          "Anatomically heterocercal (spine extends into upper lobe) yet externally symmetrical like tunas for pelagic cruising.",
      },
      {
        id: "sh-internal-heart",
        meshId: "dorsal_vessel",
        name: "2-Chambered Heart & Spiral Valve Gut",
        scientificTerm: "Cor & Valvula Spiralis",
        region: "Internal",
        position: [0, -0.05, 0.55],
        cameraOffset: [1.8, 0.6, 0.8],
        summary:
          "Single-circuit ventral 2-chambered heart (atrium + ventricle) paired with a corkscrew spiral-valve intestine.",
        physiologicalFunction:
          "Heart pumps deoxygenated blood straight to gills; spiral valve triples intestinal absorption area without lengthening the body.",
        examNotes:
          "Notice Chordate body-plan inversion vs. insects: VENTRAL heart and DORSAL hollow nerve cord!",
      },
      {
        id: "sh-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Dorsal Hollow Nerve Cord & Spine",
        scientificTerm: "Medulla Spinalis (Chordata)",
        region: "Internal",
        position: [0, 0.34, -0.2],
        cameraOffset: [2.0, 0.9, -0.1],
        summary:
          "Cartilaginous vertebral column enclosing the dorsal hollow spinal cord.",
        physiologicalFunction:
          "Integrates sensory feedback with sinusoidal red-muscle myotome waves during swimming.",
        examNotes:
          "Hallmark Chordate anatomy: dorsal hollow nerve cord sits ABOVE the gut, opposite to arthropod ventral nerve cords.",
      },
    ],
  },

  {
    id: "agalychnis-callidryas",
    commonName: "Red-Eyed Tree Frog",
    scientificName: "Agalychnis callidryas",
    category: "Vertebrates",
    accentColor: "#22c55e",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Amphibia",
      order: "Anura",
      family: "Phyllomedusidae",
      genus: "Agalychnis",
      species: "A. callidryas",
    },
    metamorphosis: "Amphibian Metamorphosis",
    symmetry: "Bilateral",
    mouthparts: "Protrusible Sticky Tongue & Vomerine Teeth",
    wingType: "Webbed Saltatorial Hind Limbs & Toe Pads",
    respiratorySystem: "Triple: Lungs + Cutaneous Skin + Buccopharyngeal",
    circulatorySystem: "Closed — 3-Chambered Heart (Double Loop)",
    skeletonType: "Lightweight Ossified Tetrapod Endoskeleton",
    averageLengthMm: "50–75 mm snout-vent length",
    habitat: "Neotropical lowland rainforest canopies near woodland ponds",
    ecologicalRole:
      "Nocturnal arboreal insectivore and sensitive bioindicator of rainforest humidity and water purity.",
    diagnosticTraits: [
      "Permeable, glandular, scaleless emerald skin enabling cutaneous respiration (breathing through skin)",
      "Flash (startle) coloration: bright crimson eyes, electric-blue striped flanks, and orange feet",
      "Three-chambered heart (2 atria + 1 ventricle) driving pulmocutaneous and systemic loops",
      "Classic aquatic-to-terrestrial metamorphosis from gilled herbivorous tadpole to lunged carnivorous adult",
    ],
    lifeCycle: [
      {
        stage: "Arboreal Egg Clutch",
        duration: "5–7 days",
        description:
          "Gelatinous eggs laid on leaves overhanging forest ponds; embryos hatch early in seconds if a snake vibrates the leaf!",
      },
      {
        stage: "Aquatic Tadpole",
        duration: "6–10 weeks",
        description:
          "Tail-propelled larva with gills, lateral line, and herbivorous rasping mouthparts.",
      },
      {
        stage: "Metamorph & Adult Frog",
        duration: "5 years",
        description:
          "Thyroxine hormone triggers tail resorption (apoptosis), limb growth, lung development, and transition to terrestrial life.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.2, 2.2, 3.2], target: [0, 0.1, 0] },
      head: { position: [1.5, 1.0, 2.3], target: [0, 0.3, 0.85] },
      thorax: { position: [2.0, 1.3, 0.8], target: [0, 0.18, 0.05] },
      abdomen: { position: [2.2, 1.1, -2.0], target: [0, 0.0, -0.7] },
      dorsal: { position: [0.05, 4.4, 0.1], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -3.4, 1.2], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "fr-eyes",
        meshId: "eyes",
        name: "Crimson Bulging Eyes & Nictitating Membrane",
        scientificTerm: "Oculi (Vertical Pupils)",
        region: "Head",
        position: [0.34, 0.56, 0.92],
        cameraOffset: [1.1, 0.6, 1.1],
        summary:
          "Startling ruby-red eyes with vertical slit pupils and a translucent patterned third eyelid.",
        physiologicalFunction:
          "Sudden opening startles nocturnal predators; frogs also retract eyeballs inward to help push food down the esophagus!",
        examNotes:
          "Gold-veined translucent nictitating membrane lets sleeping frogs spot shadows while staying hidden.",
      },
      {
        id: "fr-tympanum",
        meshId: "tympanum",
        name: "External Tympanic Membrane",
        scientificTerm: "Membrana Tympanica",
        region: "Head",
        position: [0.46, 0.34, 0.62],
        cameraOffset: [1.1, 0.5, 0.8],
        summary:
          "Circular flush eardrum disc situated directly behind each eye.",
        physiologicalFunction:
          "Transmits airborne mating calls and territorial vibrations to the single middle-ear bone (columella).",
        examNotes:
          "In many frog species, males have a tympanum wider than their eye diameter.",
      },
      {
        id: "fr-skin",
        meshId: "torso",
        name: "Permeable Cutaneous Skin",
        scientificTerm: "Integumentum (Cutaneous Respiration)",
        region: "Thorax",
        position: [0, 0.34, 0.05],
        cameraOffset: [1.6, 1.0, 1.2],
        summary:
          "Moist, scaleless neon-green dorsal skin concealing electric-blue barred flanks.",
        physiologicalFunction:
          "Dense subcutaneous capillaries exchange O₂ and CO₂ directly across moist skin alongside mucous and antimicrobial peptide glands.",
        examNotes:
          "Permeable skin makes Amphibia ('double life') exquisitely vulnerable to aquatic pollution and chytrid fungus.",
      },
      {
        id: "fr-forelimbs",
        meshId: "forelimbs",
        name: "Adhesive Forelimbs & Toe Discs",
        scientificTerm: "Membra Anteriora",
        region: "Thorax",
        position: [0.68, -0.35, 0.72],
        cameraOffset: [1.3, 0.4, 1.2],
        summary:
          "Slender orange-footed forelimbs tipped with widened wet-adhesion suction pads.",
        physiologicalFunction:
          "Microscopic hexagonal nanopillars exude mucous films generating capillary and Stefan adhesion on wet vertical leaves.",
        examNotes:
          "Forelimbs act as shock absorbers upon landing and clasp females during amplexus.",
      },
      {
        id: "fr-hindlimbs",
        meshId: "hindlimbs",
        name: "Folded Saltatorial Hind Legs",
        scientificTerm: "Membra Posteriora (Urostyle Power)",
        region: "Abdomen",
        position: [0.82, -0.1, -0.58],
        cameraOffset: [1.7, 0.8, -0.8],
        summary:
          "Long, Z-folded muscular thighs and shanks ending in webbed bright-orange feet.",
        physiologicalFunction:
          "Fused pelvic rod (urostyle) and elongated ankle bones (astragalus/calcaneum) catapult the frog across canopy gaps.",
        examNotes:
          "Order Anura ('without tail') fuses posterior vertebrae into the rigid urostyle for jump mechanics.",
      },
      {
        id: "fr-heart",
        meshId: "dorsal_vessel",
        name: "3-Chambered Amphibian Heart",
        scientificTerm: "Cor (2 Atria + 1 Ventricle)",
        region: "Internal",
        position: [0, 0.14, 0.25],
        cameraOffset: [1.4, 0.6, 0.9],
        summary:
          "Ventral three-chambered heart driving a dual-circuit pulmocutaneous and systemic circulation.",
        physiologicalFunction:
          "A spiral ridge inside the single ventricle keeps oxygenated blood from the lungs/skin mostly separate from venous blood.",
        examNotes:
          "Evolutionary bridge between 2-chambered fish hearts and 4-chambered bird/mammal hearts!",
      },
      {
        id: "fr-lungs",
        meshId: "digestive_tract",
        name: "Positive-Pressure Lungs & Gut",
        scientificTerm: "Pulmones & Tractus Digestivus",
        region: "Internal",
        position: [0, 0.08, -0.18],
        cameraOffset: [1.4, 0.5, -0.5],
        summary:
          "Paired simple sac-like lungs filled by throat-pumping (buccal pumping) rather than a ribcage diaphragm.",
        physiologicalFunction:
          "Frogs lack ribs and diaphragms—they gulp air into the mouth floor and force it downward into the lungs.",
        examNotes:
          "Positive-pressure buccal pumping (amphibians) vs. negative-pressure thoracic suction (amniotes).",
      },
    ],
  },

  {
    id: "chelonia-mydas",
    commonName: "Green Sea Turtle",
    scientificName: "Chelonia mydas",
    category: "Vertebrates",
    accentColor: "#059669",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Reptilia",
      order: "Testudines",
      family: "Cheloniidae",
      genus: "Chelonia",
      species: "C. mydas",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Serrated Keratinous Rhamphotheca (Beak)",
    wingType: "Hydrofoil Paddle Flippers",
    respiratorySystem: "Spongy Alveolar Lungs (Up to 5-Hour Breath-Hold)",
    circulatorySystem: "Closed — 3-Chambered Reptilian Heart (Partial Septum)",
    skeletonType: "Fused Rib-Vertebral Bony Carapace & Plastron",
    averageLengthMm: "900–1,200 mm carapace length",
    habitat: "Tropical & subtropical seagrass meadows, coral reefs, and open oceans",
    ecologicalRole:
      "Keystone marine herbivore cropping seagrass beds to boost productivity and nutrient cycling.",
    diagnosticTraits: [
      "Ribs, vertebrae, and dermal bone fused into a rigid dorsal carapace covered in keratin scutes",
      "Amniotic leathery eggs laid on natal beaches—allowing embryonic gas exchange on land",
      "Modified non-retractable wing-like foreflippers generating underwater flight lift",
      "Lacrimal orbital salt glands excrete excess marine sodium as viscous 'turtle tears'",
    ],
    lifeCycle: [
      {
        stage: "Amniotic Beach Nest",
        duration: "50–70 days",
        description:
          "Temperature-Dependent Sex Determination (TSD): warmer sand incubates females, cooler sand produces males.",
      },
      {
        stage: "Pelagic Hatchling ('Lost Years')",
        duration: "3–5 years",
        description:
          "Sprints to surf and drifts inside floating Sargassum weed mats eating invertebrates.",
      },
      {
        stage: "Herbivorous Adult",
        duration: "60–80+ years",
        description:
          "Returns via geomagnetic imprinting to the exact natal coastline where it hatched decades earlier.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.8, 2.4, 3.8], target: [0, 0.1, 0] },
      head: { position: [1.5, 0.9, 2.7], target: [0, 0.12, 1.55] },
      thorax: { position: [2.5, 2.0, 1.4], target: [0, 0.32, 0] },
      abdomen: { position: [2.2, 1.2, -2.5], target: [0, 0.0, -1.2] },
      dorsal: { position: [0.05, 5.2, 0.05], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -4.0, 1.0], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "tu-carapace",
        meshId: "carapace",
        name: "Scuted Bony Carapace",
        scientificTerm: "Carapax (Fused Costal Plates & Scutes)",
        region: "Thorax",
        position: [0, 0.56, -0.05],
        cameraOffset: [2.0, 1.6, 1.5],
        summary:
          "Hydrodynamic domed shell formed by the turtle's own expanded ribs and thoracic vertebrae tiled with keratin scutes.",
        physiologicalFunction:
          "Defends against tiger sharks while minimizing drag; a turtle CANNOT crawl out of its shell—it IS its ribcage!",
        examNotes:
          "Four pairs of lateral costal scutes separate Green Sea Turtles from Loggerheads (5 pairs).",
      },
      {
        id: "tu-plastron",
        meshId: "plastron",
        name: "Ventral Plastron",
        scientificTerm: "Plastron",
        region: "Abdomen",
        position: [0, -0.26, -0.05],
        cameraOffset: [1.8, -1.4, 1.4],
        summary:
          "Cream-yellow armored belly plate formed from fused clavicles, interclavicle, and gastralia.",
        physiologicalFunction:
          "Protects ventral organs when resting on coral heads and stabilizes buoyancy.",
        examNotes:
          "Because the ribcage is rigid, turtles breathe using abdominal limb-girdle muscles to compress and expand the lungs.",
      },
      {
        id: "tu-head",
        meshId: "head",
        name: "Scaly Head & Serrated Beak",
        scientificTerm: "Cranium (Anapsid-Like) & Rhamphotheca",
        region: "Head",
        position: [0, 0.16, 1.55],
        cameraOffset: [1.4, 0.7, 1.4],
        summary:
          "Streamlined non-retractable head armed with a serrated keratinous beak and orbital salt glands.",
        physiologicalFunction:
          "Shears tough turtle-grass blades cleanly; lacrimal salt glands keep internal plasma osmolality balanced in seawater.",
        examNotes:
          "Green Sea Turtles get their name not from their shell, but from the greenish fat produced by their seagrass diet!",
      },
      {
        id: "tu-foreflippers",
        meshId: "foreflippers",
        name: "Hydrofoil Foreflippers",
        scientificTerm: "Membra Anteriora",
        region: "Thorax",
        position: [1.55, 0.0, 0.52],
        cameraOffset: [2.2, 1.2, 1.6],
        summary:
          "Elongated, rigid paddle wings containing hyper-extended finger bones (phalanges).",
        physiologicalFunction:
          "Executes a figure-eight underwater 'flight' stroke delivering effortless transoceanic migration.",
        examNotes:
          "Classic vertebrate limb homology: same humerus, radius, ulna, and 5 digits as a human hand or bat wing!",
      },
      {
        id: "tu-hindflippers",
        meshId: "hindflippers",
        name: "Rudder Hind Flippers",
        scientificTerm: "Membra Posteriora",
        region: "Abdomen",
        position: [0.82, -0.08, -1.28],
        cameraOffset: [1.8, 0.8, -1.4],
        summary:
          "Broad webbed rear paddles acting as precision rudders and nesting shovels.",
        physiologicalFunction:
          "Steers pitch/yaw underwater and scoops flask-shaped egg chambers in dry beach sand.",
        examNotes:
          "Sea turtles cannot retract their head or flippers into the shell unlike terrestrial tortoises.",
      },
      {
        id: "tu-internal-lungs",
        meshId: "digestive_tract",
        name: "Dorsal Alveolar Lungs & Heart",
        scientificTerm: "Pulmones & Cor Reptilianum",
        region: "Internal",
        position: [0, 0.16, 0.0],
        cameraOffset: [1.8, 1.1, 1.2],
        summary:
          "Large spongy lungs tucked directly beneath the carapace roof paired with a 3-chambered diving heart.",
        physiologicalFunction:
          "Heart shunts blood away from lungs during deep dives (right-to-left shunt) to conserve oxygen for up to 5 hours while resting.",
        examNotes:
          "Reptilian cardiac shunting is an evolutionary adaptation for prolonged diving, not a 'primitive flaw'.",
      },
    ],
  },

  {
    id: "eukaryotic-cell",
    commonName: "Eukaryotic Animal Cell",
    scientificName: "Cellula animalis (Level 3 of Life)",
    category: "Cellular",
    accentColor: "#38bdf8",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia (Metazoa)",
      phylum: "All Animal Phyla",
      class: "Cellular Level of Organization",
      order: "Eukaryotic Cytology",
      family: "Somatic Metazoan Cell",
      genus: "Cellula",
      species: "C. animalis",
    },
    metamorphosis: "Mitotic Cell Cycle",
    symmetry: "Spherical / Polarized",
    mouthparts: "Endocytosis & Receptor-Mediated Phagocytosis",
    wingType: "Cytoskeletal Actin & Microtubule Motility",
    respiratorySystem: "Mitochondrial Oxidative Phosphorylation (ATP)",
    circulatorySystem: "Cytoplasmic Streaming & Kinesin Vesicle Transport",
    skeletonType: "Cytoskeleton (Microtubules, Actin, Intermediate Filaments)",
    averageLengthMm: "0.015–0.030 mm (15–30 µm)",
    habitat: "Building block of every animal tissue across Earth's biosphere",
    ecologicalRole:
      "Fundamental self-replicating unit of all multicellular zoological organisms—Level 3 in the Hierarchy of Life.",
    diagnosticTraits: [
      "Flexible phospholipid bilayer plasma membrane with NO rigid cellulose/chitin cell wall",
      "Double-membraned nucleus safeguarding linear chromosomes packed in chromatin",
      "Semi-autonomous mitochondria generating ATP via chemiosmotic electron transport",
      "Endomembrane assembly line: Rough ER → Transport Vesicles → Golgi Apparatus → Secretion/Lysosomes",
    ],
    lifeCycle: [
      {
        stage: "G₁ Phase (Growth)",
        duration: "~8–12 hours",
        description:
          "Cell synthesizes proteins, duplicates organelles, and carries out specialized tissue metabolism.",
      },
      {
        stage: "S Phase (DNA Synthesis)",
        duration: "~6–8 hours",
        description:
          "Complete semi-conservative replication of nuclear chromosomes and centrosome duplication.",
      },
      {
        stage: "G₂ Phase (Preparation)",
        duration: "~3–4 hours",
        description:
          "DNA damage checkpoints verify fidelity and tubulin polymerizes for the mitotic spindle.",
      },
      {
        stage: "M Phase (Mitosis & Cytokinesis)",
        duration: "~1 hour",
        description:
          "Prophase → Metaphase → Anaphase → Telophase divides chromosomes; actin cleavage furrow pinches two daughter cells.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.6, 2.3, 3.6], target: [0, 0.15, 0] },
      head: { position: [1.8, 1.1, 1.8], target: [0, 0.2, 0] },
      thorax: { position: [2.2, 0.9, 2.0], target: [0.7, 0.15, 0.4] },
      abdomen: { position: [-2.2, 1.0, -2.0], target: [-0.6, -0.1, -0.4] },
      dorsal: { position: [0.05, 4.8, 0.05], target: [0, 0.15, 0] },
      ventral: { position: [0.2, -4.0, 1.2], target: [0, 0.1, 0] },
    },
    parts: [
      {
        id: "cell-membrane",
        meshId: "plasma_membrane",
        name: "Plasma Membrane",
        scientificTerm: "Membrana Plasmatica (Fluid Mosaic)",
        region: "Head",
        position: [1.55, 0.2, 0.1],
        cameraOffset: [1.9, 1.1, 1.9],
        summary:
          "Semi-permeable amphipathic phospholipid bilayer studded with cholesterol, ion channels, and glycoproteins.",
        physiologicalFunction:
          "Maintains resting electrochemical potential, mediates cell signaling, and enables endocytosis/exocytosis.",
        examNotes:
          "Animal cells use cholesterol to buffer membrane fluidity across temperatures and lack rigid cell walls.",
      },
      {
        id: "cell-nucleus",
        meshId: "nucleus",
        name: "Nucleus & Nucleolus",
        scientificTerm: "Nucleus & Nucleolus",
        region: "Internal",
        position: [0, 0.25, 0],
        cameraOffset: [1.6, 0.9, 1.6],
        summary:
          "Double-membraned genetic command sphere perforated by nuclear pores, surrounding a dense nucleolus.",
        physiologicalFunction:
          "Houses chromosomal DNA, transcribes mRNA, and assembles ribosomal subunits inside the nucleolus.",
        examNotes:
          "Nuclear envelope is continuous with the outer membrane of the Rough Endoplasmic Reticulum.",
      },
      {
        id: "cell-mitochondria",
        meshId: "mitochondria",
        name: "Mitochondria (ATP Powerhouses)",
        scientificTerm: "Mitochondria (Cristae & Matrix)",
        region: "Internal",
        position: [0.95, 0.15, 0.65],
        cameraOffset: [1.4, 0.8, 1.3],
        summary:
          "Bean-shaped double-membraned organelles folded internally into high-surface-area cristae.",
        physiologicalFunction:
          "Runs the Krebs cycle and oxidative phosphorylation to synthesize ~30–32 ATP per glucose molecule.",
        examNotes:
          "Contains its own circular mtDNA and 70S ribosomes—proof of ancient bacterial endosymbiosis.",
      },
      {
        id: "cell-er",
        meshId: "rough_er",
        name: "Rough Endoplasmic Reticulum",
        scientificTerm: "Reticulum Endoplasmaticum Granulosum",
        region: "Internal",
        position: [-0.72, 0.22, 0.35],
        cameraOffset: [1.5, 0.9, 1.4],
        summary:
          "Folded concentric membrane cisternae studded with protein-translating ribosomes wrapping the nucleus.",
        physiologicalFunction:
          "Folds, glycosylates, and quality-checks secreted proteins, membrane receptors, and digestive enzymes.",
        examNotes:
          "Smooth ER (lacking ribosomes) synthesizes membrane lipids, steroid hormones, and stores Ca²⁺ ions.",
      },
      {
        id: "cell-golgi",
        meshId: "golgi",
        name: "Golgi Apparatus",
        scientificTerm: "Apparatus Golgii",
        region: "Internal",
        position: [0.15, -0.45, 0.95],
        cameraOffset: [1.4, 0.5, 1.5],
        summary:
          "Polarized stack of flattened membrane sacs (cisternae) budding off transport vesicles.",
        physiologicalFunction:
          "Modifies, tags (e.g. mannose-6-phosphate), sorts, and packages proteins from the ER for secretion or lysosomes.",
        examNotes:
          "Cis face receives vesicles from the ER; trans face ships finished vesicles toward the plasma membrane.",
      },
      {
        id: "cell-lysosomes",
        meshId: "lysosomes",
        name: "Lysosomes",
        scientificTerm: "Lysosomata",
        region: "Internal",
        position: [-0.88, -0.35, -0.58],
        cameraOffset: [1.3, 0.6, -1.2],
        summary:
          "Acidic (pH ~4.8) spherical recycling vesicles packed with over 50 hydrolytic enzymes.",
        physiologicalFunction:
          "Digests phagocytosed pathogens and recycles worn-out organelles through autophagy.",
        examNotes:
          "Cytosol stays neutral (~pH 7.2), protecting the cell if a single lysosome leaks.",
      },
      {
        id: "cell-centrosome",
        meshId: "centrosome",
        name: "Centrosome (Paired Centrioles)",
        scientificTerm: "Centrosoma & Centrioli (9×3 Microtubules)",
        region: "Internal",
        position: [0.62, 0.78, -0.48],
        cameraOffset: [1.3, 0.9, -1.1],
        summary:
          "Perpendicular pair of barrel-shaped microtubule triplets acting as the animal cell's MTOC.",
        physiologicalFunction:
          "Organizes the mitotic spindle fibers that pull sister chromatids apart during cell division.",
        examNotes:
          "Centrioles are present in almost all animal cells (and flagellated sperm) but absent in flowering plants!",
      },
    ],
  },

  {
    id: "ursus-arctos",
    commonName: "Scandinavian Brown Bear",
    scientificName: "Ursus arctos",
    category: "Vertebrates",
    accentColor: "#7c4a26",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Mammalia",
      order: "Carnivora",
      family: "Ursidae",
      genus: "Ursus",
      species: "U. arctos",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Heterodont Dentition (Canines, Bunodont Molars & Carnassials)",
    wingType: "Plantigrade Quadrupedal Locomotion",
    respiratorySystem: "Negative-Pressure Diaphragmatic Alveolar Lungs",
    circulatorySystem: "Closed — 4-Chambered Endothermic Heart (8 bpm in Hibernation)",
    skeletonType: "Heavy Ossified Mammalian Endoskeleton & Sagittal-Crest Skull",
    averageLengthMm: "1,700–2,400 mm",
    habitat: "Boreal taiga forests, Scandinavian mountain valleys, and subarctic tundra",
    ecologicalRole:
      "Omnivorous apex keystone mammal dispersing forest berries, aerating soil, and modeling extreme hibernation physiology.",
    diagnosticTraits: [
      "Pronounced muscular shoulder hump anchoring massive forelimb digging muscles (distinguishing U. arctos from black bears)",
      "Heavy skull with pronounced sagittal crest, shearing carnassials, and broad crushing bunodont molars for omnivory",
      "Plantigrade stance walking flat on soles and heels with five non-retractable curved claws",
      "Winter hibernation marvel: heart rate drops from ~45 to 8 bpm while recycling urea nitrogen into muscle protein without bone loss",
    ],
    lifeCycle: [
      {
        stage: "Delayed Implantation & Den Birth",
        duration: "6–8 months (birth in winter den)",
        description:
          "Blastocyst pauses until late autumn; tiny altricial cubs (~500 g) are born inside the winter hibernation den.",
      },
      {
        stage: "Dependent Cub",
        duration: "1.5–2.5 years",
        description:
          "Nurses on fat-rich milk (up to 33% lipid) and learns seasonal foraging routes and den excavation from the mother.",
      },
      {
        stage: "Subadult Dispersal",
        duration: "3–5 years",
        description:
          "Young males disperse tens to hundreds of kilometers; females often inherit adjacent maternal territories.",
      },
      {
        stage: "Adult Omnivore",
        duration: "20–30 years",
        description:
          "Cycles annually between autumn hyperphagia (gaining >35% body fat) and 5–7 months of winter dormancy without urinating or defecating.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.2, 2.2, 3.8], target: [0, 0.25, 0] },
      head: { position: [1.8, 1.1, 2.9], target: [0, 0.55, 1.45] },
      thorax: { position: [2.6, 1.5, 1.4], target: [0, 0.52, 0.4] },
      abdomen: { position: [2.8, 1.2, -2.5], target: [0, 0.35, -0.85] },
      dorsal: { position: [0.05, 5.4, 0.1], target: [0, 0.2, 0] },
      ventral: { position: [0.2, -3.5, 1.5], target: [0, 0.1, 0] },
    },
    parts: [
      {
        id: "br-skull",
        meshId: "skull_head",
        name: "Cranial Skull & Sagittal Crest",
        scientificTerm: "Cranium (Ursidae)",
        region: "Head",
        position: [0, 0.56, 1.48],
        cameraOffset: [1.4, 0.65, 1.3],
        summary:
          "Broad, dish-faced mammalian skull featuring a tall sagittal ridge anchoring immense temporalis jaw muscles.",
        physiologicalFunction:
          "Generates crushing bite forces exceeding 1,100 PSI while housing an enlarged olfactory bulb capable of smelling carrion kilometers away.",
        examNotes:
          "Key mammal skull trait: single lower jawbone (dentary) articulating with the squamosal, plus 3 middle-ear ossicles (malleus, incus, stapes).",
      },
      {
        id: "br-dentition",
        meshId: "jaws",
        name: "Omnivorous Heterodont Dentition",
        scientificTerm: "Dentes (Incisors, Canines, Premolars, Molars)",
        region: "Head",
        position: [0, 0.36, 1.85],
        cameraOffset: [1.2, 0.35, 1.2],
        summary:
          "Specialized tooth types combining piercing canines with broad, flat-cusped bunodont crushing molars.",
        physiologicalFunction:
          "Allows rapid dietary switching from spring ungulate prey to autumn bilberries, roots, ants, and salmon.",
        examNotes:
          "Dental formula of Ursus arctos is I 3/3, C 1/1, P 4/4, M 2/3 = 42 teeth—contrast with hypercarnivorous felids (30 teeth).",
      },
      {
        id: "br-shoulder-hump",
        meshId: "shoulder_hump",
        name: "Muscular Shoulder Hump",
        scientificTerm: "Regio Interscapularis",
        region: "Thorax",
        position: [0, 0.92, 0.52],
        cameraOffset: [1.8, 0.9, 1.2],
        summary:
          "Distinctive elevated mound of rhomboid and trapezius musculature over the scapulae.",
        physiologicalFunction:
          "Powers rapid excavation of winter hibernation dens in frozen hillside soil and overturning heavy logs for insects.",
        examNotes:
          "The pronounced shoulder hump + long straight claws immediately distinguish Brown Bears (Ursus arctos) from American Black Bears (U. americanus).",
      },
      {
        id: "br-pelage",
        meshId: "torso",
        name: "Insulative Fur Pelage & Adipose Layer",
        scientificTerm: "Pelage & Panniculus Adiposus",
        region: "Abdomen",
        position: [0, 0.45, -0.45],
        cameraOffset: [2.2, 1.0, -0.8],
        summary:
          "Dense dual-layer keratinous fur (woolly underfur + grizzled guard hairs) over thick autumn subcutaneous fat.",
        physiologicalFunction:
          "Retains metabolic heat in subzero Scandinavian dens; adipose oxidation supplies 100% of winter water and calories.",
        examNotes:
          "Hair (keratinous pelage) and mammary glands are the two universal synapomorphies of Class Mammalia.",
      },
      {
        id: "br-paws",
        meshId: "limbs",
        name: "Plantigrade Limbs & Digging Claws",
        scientificTerm: "Pedes Plantigradi",
        region: "Thorax",
        position: [0.62, -0.62, 0.65],
        cameraOffset: [1.7, 0.4, 1.4],
        summary:
          "Five-toed flat-footed limbs tipped with long, pale, non-retractable curved digging claws.",
        physiologicalFunction:
          "Distributes heavy body mass across snow and boggy terrain while enabling stable bipedal threat postures.",
        examNotes:
          "Compare mammalian foot postures: Plantigrade (bears, humans), Digitigrade (dogs, cats), and Unguligrade (reindeer, horses).",
      },
      {
        id: "br-heart",
        meshId: "dorsal_vessel",
        name: "4-Chambered Hibernating Heart",
        scientificTerm: "Cor (Mammalia — Double Circuit)",
        region: "Internal",
        position: [0, 0.35, 0.45],
        cameraOffset: [1.7, 0.7, 1.0],
        summary:
          "Completely divided 4-chambered ventral heart separating oxygenated pulmonary and systemic blood.",
        physiologicalFunction:
          "During Scandinavian winter hibernation, exhibits extreme respiratory sinus arrhythmia—pausing up to 15 seconds between beats (~8 bpm) without forming blood clots!",
        examNotes:
          "Toggle X-Ray mode to inspect the mammalian thoracic cavity and spine; bear platelets suppress clotting protein HSP47 during winter dormancy.",
      },
      {
        id: "br-lungs",
        meshId: "digestive_tract",
        name: "Alveolar Lungs & Metabolic Reserve",
        scientificTerm: "Pulmones & Hepar",
        region: "Internal",
        position: [0, 0.32, -0.25],
        cameraOffset: [1.8, 0.7, -0.5],
        summary:
          "Spongy mammalian lungs driven by a muscular thoracic diaphragm, paired with nitrogen-recycling kidneys and liver.",
        physiologicalFunction:
          "Diaphragm generates negative-pressure suction; gut microbes recycle urinary urea back into amino acids during 6 months of hibernation.",
        examNotes:
          "Only mammals possess a muscular diaphragm separating the thoracic and abdominal cavities.",
      },
      {
        id: "br-spine",
        meshId: "ventral_nerve_cord",
        name: "Ossified Vertebral Column & Spinal Cord",
        scientificTerm: "Columna Vertebralis",
        region: "Internal",
        position: [0, 0.68, -0.1],
        cameraOffset: [1.9, 0.9, -0.2],
        summary:
          "Regionalized mammalian spine (7 cervical, 14 thoracic, 6 lumbar vertebrae) enclosing the dorsal hollow spinal cord.",
        physiologicalFunction:
          "Balances bone-building osteoblasts and bone-resorbing osteoclasts during winter immobility, completely preventing disuse osteoporosis.",
        examNotes:
          "Nearly all mammals—from mice and brown bears to giraffes—have exactly 7 cervical (neck) vertebrae!",
      },
    ],
  },

  {
    id: "sagittarius-serpentarius",
    commonName: "Secretary Bird",
    scientificName: "Sagittarius serpentarius",
    category: "Vertebrates",
    accentColor: "#d97706",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Aves",
      order: "Accipitriformes",
      family: "Sagittariidae",
      genus: "Sagittarius",
      species: "S. serpentarius",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Hooked Raptorial Keratinous Beak (Rhamphotheca)",
    wingType: "Broad Soaring Feathered Wings (Primaries, Secondaries & Alula)",
    respiratorySystem: "Unidirectional Parabronchial Lungs + 9 Air Sacs",
    circulatorySystem: "Closed — High-Output 4-Chambered Endothermic Heart",
    skeletonType: "Lightweight Pneumatic (Hollow) Avian Endoskeleton & Keeled Sternum",
    averageLengthMm: "1,250–1,500 mm tall (2,100 mm wingspan)",
    habitat: "Sub-Saharan African open grasslands, savannas, and thorny acacia plains",
    ecologicalRole:
      "Terrestrial apex raptor stalking venomous snakes (cobras, puff adders), locusts, and rodents on foot up to 30 km/day.",
    diagnosticTraits: [
      "Elongated crane-like scaly legs delivering fatal stomping kicks at 5× its own body weight in 15 milliseconds",
      "Distinctive crown of ~20 black-tipped occipital crest plumes resembling old-fashioned quill pens",
      "Broad feathered wings with slotted primary remiges for thermal soaring and defensive shielding against snake strikes",
      "Unidirectional avian airflow via 9 air sacs + hollow strutted pneumatic bones for flight efficiency",
    ],
    lifeCycle: [
      {
        stage: "Cleidoic Calcareous Egg",
        duration: "42–46 days incubation",
        description:
          "2–3 pale greenish-white hard-shelled amniotic eggs laid atop flat acacia tree canopies.",
      },
      {
        stage: "Altricial Chick",
        duration: "65–85 days",
        description:
          "Down-covered nestlings fed regurgitated insects and liquefied meat before practicing wing-flapping and stomp-hunting.",
      },
      {
        stage: "Adult Terrestrial Raptor",
        duration: "10–15 years",
        description:
          "Monogamous lifelong pairs patrolling vast grassland territories on foot and soaring on midday thermals.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.8, 2.0, 3.8], target: [0, 0.35, 0] },
      head: { position: [1.3, 1.85, 2.1], target: [0, 1.65, 0.72] },
      thorax: { position: [2.4, 1.4, 1.5], target: [0, 0.78, 0.0] },
      abdomen: { position: [2.6, 0.3, 2.0], target: [0, -0.35, 0.1] },
      dorsal: { position: [0.05, 5.4, 0.2], target: [0, 0.5, 0] },
      ventral: { position: [0.2, -3.4, 1.5], target: [0, 0.2, 0] },
    },
    parts: [
      {
        id: "sb-crest-head",
        meshId: "head_crest",
        name: "Occipital Quill Crest & Bare Facial Skin",
        scientificTerm: "Crista Occipitalis",
        region: "Head",
        position: [0, 1.72, 0.65],
        cameraOffset: [1.2, 0.55, 1.2],
        summary:
          "Crown of long black-tipped display plumes rising behind bright orange-red bare lores and fierce eyes.",
        physiologicalFunction:
          "Flares upright during courtship, territorial displays, and snake confrontations; long eyelashes shield eyes from savanna dust.",
        examNotes:
          "Feathers (beta-keratin epidermal appendages) are the defining synapomorphy of Class Aves (modern theropod dinosaurs).",
      },
      {
        id: "sb-beak",
        meshId: "beak",
        name: "Hooked Raptorial Beak",
        scientificTerm: "Rhamphotheca (Maxilla & Mandible)",
        region: "Head",
        position: [0, 1.56, 1.05],
        cameraOffset: [1.0, 0.3, 1.1],
        summary:
          "Sharp downward-curved toothless keratin bill designed to sever prey spines and tear flesh.",
        physiologicalFunction:
          "Replaces heavy bony jaws and teeth to minimize cranial weight for flight while maintaining raptorial tearing power.",
        examNotes:
          "All living birds (Neornithes) completely lack teeth, grinding food internally in a muscular gizzard (ventriculus).",
      },
      {
        id: "sb-wings",
        meshId: "wings",
        name: "Feathered Flight Wings (Primaries & Coverts)",
        scientificTerm: "Alae (Remiges Primarii & Secundarii)",
        region: "Thorax",
        position: [1.15, 0.92, -0.05],
        cameraOffset: [2.1, 1.2, 1.5],
        summary:
          "Asymmetrical airfoil wings layered with black primary flight feathers, gray secondary coverts, and a thumb-like alula.",
        physiologicalFunction:
          "Generates lift during savanna soaring, prevents low-speed stalls via the slotted alula, and deflects venomous snake fangs during combat.",
        examNotes:
          "Avian wing topography (like hawk & tanager plates): Primaries attach to the fused hand (carpometacarpus) for thrust; Secondaries attach to the ulna for lift!",
      },
      {
        id: "sb-tail",
        meshId: "tail_feathers",
        name: "Elongated Central Rectrices (Tail)",
        scientificTerm: "Rectrices",
        region: "Abdomen",
        position: [0, 0.42, -1.35],
        cameraOffset: [1.8, 0.8, -1.4],
        summary:
          "Wedge-shaped black-and-white tail with two exceptionally long central steering plumes.",
        physiologicalFunction:
          "Acts as a counterbalance during lightning-fast bipedal stomping strikes and steers yaw during gliding.",
        examNotes:
          "Tail feathers anchor onto a fused terminal tailbone called the pygostyle.",
      },
      {
        id: "sb-legs",
        meshId: "legs",
        name: "Scutellated Stomping Legs (Tarsometatarsus)",
        scientificTerm: "Tarsometatarsus & Pedis",
        region: "Abdomen",
        position: [0.24, -0.35, 0.08],
        cameraOffset: [1.9, 0.4, 1.6],
        summary:
          "Longest legs of any raptor, armored with thick reptilian keratin scales and feathered black 'breeches' above the knee.",
        physiologicalFunction:
          "Delivers 195-Newton stomping blows (~5× body weight) in 15 milliseconds—stunning venomous cobras before they can strike back.",
        examNotes:
          "What looks like a bird's backward-bending 'knee' is actually its ANKLE (intertarsal joint); the true knee stays tucked beneath the feathers!",
      },
      {
        id: "sb-air-sacs",
        meshId: "digestive_tract",
        name: "Unidirectional Lungs & Air Sacs",
        scientificTerm: "Pulmones & Sacci Pneumatici",
        region: "Internal",
        position: [0, 0.82, 0.08],
        cameraOffset: [1.6, 0.7, 1.0],
        summary:
          "Rigid parabronchial lungs ventilated continuously in ONE direction by 9 bellows-like air sacs.",
        physiologicalFunction:
          "Delivers fresh oxygen during BOTH inhalation and exhalation via crosscurrent gas exchange—far more efficient than tidal mammalian lungs.",
        examNotes:
          "A single breath of air takes TWO full respiratory cycles to traverse the avian air-sac and lung loop!",
      },
      {
        id: "sb-heart",
        meshId: "dorsal_vessel",
        name: "4-Chambered Avian Heart & Keeled Sternum",
        scientificTerm: "Cor & Carina Sterni",
        region: "Internal",
        position: [0, 0.68, 0.25],
        cameraOffset: [1.5, 0.6, 1.1],
        summary:
          "Relatively oversized 4-chambered heart resting inside a deep keeled breastbone (carina) anchoring huge pectoralis muscles.",
        physiologicalFunction:
          "Sustains high endothermic body temperature (~41°C) and continuous aerobic endurance during flight and savanna patrols.",
        examNotes:
          "Birds and mammals evolved 4-chambered hearts and endothermy independently (convergent evolution).",
      },
    ],
  },

  {
    id: "salvelinus-malma",
    commonName: "Dolly Varden Trout",
    scientificName: "Salvelinus malma",
    category: "Vertebrates",
    accentColor: "#e11d48",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Actinopterygii (Osteichthyes)",
      order: "Salmoniformes",
      family: "Salmonidae",
      genus: "Salvelinus",
      species: "S. malma",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Terminal Ossified Maxillary Jaws & Vomerine Teeth",
    wingType: "Ray-Finned Pectoral, Dorsal, Adipose & Homocercal Caudal Fins",
    respiratorySystem: "4 Pairs of Gill Arches beneath a Bony Operculum (Buccal Pumping)",
    circulatorySystem: "Closed — 2-Chambered Heart (Countercurrent Gill Exchange)",
    skeletonType: "Fully Ossified Bony Endoskeleton & Rayed Fins (Lepidotrichia)",
    averageLengthMm: "350–650 mm",
    habitat: "Cold North Pacific coastal rivers, glacial alpine streams, and estuaries",
    ecologicalRole:
      "Anadromous cold-water salmonid char linking marine productivity to freshwater watersheds and signaling pristine stream health.",
    diagnosticTraits: [
      "Single hinged bony gill cover (operculum) pumping water actively over gills even while resting motionless",
      "Gas-filled hydrostatic Swim Bladder giving effortless neutral buoyancy (unlike sharks' oily liver!)",
      "Small fleshy Adipose Fin between dorsal and tail fins—classic field diagnostic of Family Salmonidae",
      "Olive-silver body speckled with luminous salmon-pink/crimson spots and white-edged lower fins",
    ],
    lifeCycle: [
      {
        stage: "Gravel Redd Eggs",
        duration: "3–4 months (overwinter)",
        description:
          "Female fans clean oxygenated gravel nests (redds) in cold headwater streams in autumn.",
      },
      {
        stage: "Alevin & Fry (Parr)",
        duration: "2–4 years in freshwater",
        description:
          "Hatches with an attached yolk sac (alevin), then develops camouflage parr bars feeding on aquatic insect larvae.",
      },
      {
        stage: "Smolt & Anadromous Adult",
        duration: "8–12 years",
        description:
          "Remodels gill ion-pumps (smoltification) to migrate to sea each summer and return to freshwater to spawn repeatedly (iteroparity).",
      },
    ],
    cameraPresets: {
      whole: { position: [3.8, 1.5, 3.6], target: [0, 0.1, 0] },
      head: { position: [1.8, 0.7, 2.5], target: [0, 0.12, 1.35] },
      thorax: { position: [2.4, 1.1, 1.0], target: [0, 0.25, 0.1] },
      abdomen: { position: [2.8, 1.0, -2.6], target: [0, 0.12, -1.45] },
      dorsal: { position: [0.05, 5.0, 0.1], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -3.4, 1.4], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "tr-operculum",
        meshId: "operculum",
        name: "Bony Operculum (Gill Cover)",
        scientificTerm: "Operculum",
        region: "Head",
        position: [0.38, 0.1, 1.08],
        cameraOffset: [1.3, 0.45, 1.0],
        summary:
          "Single hinged bony flap shielding four pairs of feathery countercurrent gill arches.",
        physiologicalFunction:
          "Synchronizes with mouth opening to pump oxygenated stream water over gills while holding stationary behind boulders.",
        examNotes:
          "Classic Osteichthyes vs. Chondrichthyes exam question: Trout have a single bony operculum; Sharks have 5–7 exposed gill slits!",
      },
      {
        id: "tr-head",
        meshId: "head",
        name: "Streamlined Cranium & Terminal Jaws",
        scientificTerm: "Cranium & Maxilla",
        region: "Head",
        position: [0, 0.14, 1.65],
        cameraOffset: [1.3, 0.5, 1.3],
        summary:
          "Hydrodynamic spotted head with terminal bony jaws (breeding males develop a hooked lower jaw kype).",
        physiologicalFunction:
          "Rapid suction-feeding expansion snaps up drifting aquatic insects, salmon eggs, and small baitfish.",
        examNotes:
          "Dolly Varden belong to the char genus Salvelinus—recognized by light pink/red spots on a darker olive background (opposite of dark-spotted Salmo/Oncorhynchus trout).",
      },
      {
        id: "tr-dorsal-fin",
        meshId: "dorsal_fin",
        name: "Rayed Dorsal Fin",
        scientificTerm: "Pinna Dorsalis (Lepidotrichia)",
        region: "Thorax",
        position: [0, 0.66, 0.12],
        cameraOffset: [1.8, 0.9, 0.9],
        summary:
          "Soft-rayed stabilizing fin supported by segmented flexible bony fin rays (lepidotrichia).",
        physiologicalFunction:
          "Prevents lateral roll in turbulent mountain currents and folds flat during burst swimming.",
        examNotes:
          "Class name Actinopterygii literally means 'ray-finned fishes'—representing >99% of all living fish species.",
      },
      {
        id: "tr-adipose-fin",
        meshId: "adipose_fin",
        name: "Adipose Fin",
        scientificTerm: "Pinna Adiposa",
        region: "Abdomen",
        position: [0, 0.42, -1.05],
        cameraOffset: [1.5, 0.7, -0.9],
        summary:
          "Small, fleshy, rayless fin perched posteriorly between the dorsal fin and the tail.",
        physiologicalFunction:
          "Acts as a pre-caudal flow sensor detecting vortex turbulence to improve swimming efficiency in fast rapids.",
        examNotes:
          "Presence of an adipose fin is an instant field marker for Family Salmonidae (trout, salmon, char) and catfish.",
      },
      {
        id: "tr-pectoral-pelvic",
        meshId: "pectoral_fins",
        name: "White-Edged Pectoral & Pelvic Fins",
        scientificTerm: "Pinnae Pectorales & Ventrales",
        region: "Thorax",
        position: [0.55, -0.22, 0.55],
        cameraOffset: [1.6, 0.4, 1.2],
        summary:
          "Paired steering fins edged with crisp snow-white leading margins (characteristic of char).",
        physiologicalFunction:
          "Provides fine hovering pitch control, braking, and station-holding in cold river eddies.",
        examNotes:
          "Paired pectoral and pelvic fins of bony fishes are evolutionarily homologous to tetrapod arms and legs!",
      },
      {
        id: "tr-lateral-line",
        meshId: "lateral_line",
        name: "Lateral Line & Cycloid Scales",
        scientificTerm: "Linea Lateralis",
        region: "Abdomen",
        position: [0.36, 0.16, -0.2],
        cameraOffset: [1.8, 0.6, -0.2],
        summary:
          "Porous flank sensory line running across smooth overlapping dermal cycloid scales.",
        physiologicalFunction:
          "Detects current eddies, schooling neighbors, and struggling insect nymphs on the water surface.",
        examNotes:
          "Bony fishes have thin, overlapping dermal cycloid/ctenoid scales—contrast with sharks' tooth-like placoid denticles.",
      },
      {
        id: "tr-caudal-fin",
        meshId: "caudal_fin",
        name: "Homocercal Caudal Fin",
        scientificTerm: "Pinna Caudalis (Homocercal)",
        region: "Abdomen",
        position: [0, 0.1, -2.05],
        cameraOffset: [2.0, 0.7, -1.4],
        summary:
          "Symmetrical, slightly forked bony tail fin supported by flattened hypural tail bones.",
        physiologicalFunction:
          "Delivers straight-ahead propulsive thrust without downward pitch torque.",
        examNotes:
          "Homocercal symmetrical tail (Osteichthyes) vs. Heterocercal asymmetrical tail (Chondrichthyes).",
      },
      {
        id: "tr-swim-bladder",
        meshId: "digestive_tract",
        name: "Hydrostatic Swim Bladder",
        scientificTerm: "Vesica Natatoria",
        region: "Internal",
        position: [0, 0.24, -0.15],
        cameraOffset: [1.7, 0.7, -0.1],
        summary:
          "Silvery gas-filled dorsal sac enabling effortless zero-energy neutral buoyancy at any depth.",
        physiologicalFunction:
          "In salmonids (physostomous), connects directly to the esophagus via a pneumatic duct for rapid gas adjustment.",
        examNotes:
          "Evolutionarily homologous to the tetrapod LUNG—which arose first as an air-breathing gut pouch in ancient bony fishes!",
      },
      {
        id: "tr-heart",
        meshId: "dorsal_vessel",
        name: "2-Chambered Heart & Bony Spine",
        scientificTerm: "Cor & Columna Vertebralis",
        region: "Internal",
        position: [0, -0.02, 0.85],
        cameraOffset: [1.6, 0.5, 0.9],
        summary:
          "Single-circuit 2-chambered ventral heart pumping blood straight into countercurrent gill capillaries.",
        physiologicalFunction:
          "Countercurrent blood-vs-water flow extracts over 80% of dissolved oxygen from frigid glacial water.",
        examNotes:
          "Countercurrent exchange maintains an O₂ diffusion gradient across the ENTIRE length of each gill lamella.",
      },
    ],
  },

  {
    id: "scypha-sponge",
    commonName: "Calcareous Sponge (Scypha)",
    scientificName: "Scypha (Sycon) ciliatum",
    category: "Invertebrates",
    accentColor: "#c29b61",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Porifera",
      class: "Calcarea",
      order: "Leucosolenida",
      family: "Sycettidae",
      genus: "Scypha (Sycon)",
      species: "S. ciliatum",
    },
    metamorphosis: "Planula-Medusa Cycle",
    symmetry: "Radial",
    mouthparts: "Intracellular Filter Feeding (Choanocytes)",
    wingType: "Sessile Benthic Attachment (No Locomotion)",
    respiratorySystem: "Direct Cellular Diffusion via Canal System",
    circulatorySystem: "Water Canal System (Ostia → Spongocoel → Osculum)",
    skeletonType: "Calcareous Spicules (CaCO₃ Needle Framework)",
    averageLengthMm: "20–60 mm",
    habitat: "Shallow coastal marine rocks, tidal pools, and wharf pilings",
    ecologicalRole:
      "Benthic marine filter-feeder demonstrating the Cellular Grade of animal organization (Phylum 1: Porifera).",
    diagnosticTraits: [
      "Numerous microscopic dermal body pores (ostia) drawing seawater inward",
      "Flagellated collar cells (choanocytes) lining radial canals to drive water currents and phagocytose plankton",
      "Syconoid water canal system exiting through a crown-fringed apical osculum",
      "Cellular level of organization—lacks true tissues, organs, muscles, and nervous system",
    ],
    lifeCycle: [
      {
        stage: "Internal Fertilization",
        duration: "Days",
        description:
          "Sperm released into water enter another sponge via ostia and are carried to eggs by archaeocytes.",
      },
      {
        stage: "Amphiblastula Larva",
        duration: "1–3 days",
        description:
          "Free-swimming flagellated larva exits the osculum to disperse before settling onto rock.",
      },
      {
        stage: "Sessile Adult Sponge",
        duration: "1–3 years",
        description:
          "Grows into a colonial cluster of vase-like cylinders supported by calcareous spicules.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.2, 2.0, 3.2], target: [0, 0.3, 0] },
      head: { position: [1.8, 2.0, 1.8], target: [0, 1.2, 0] },
      thorax: { position: [2.2, 1.0, 2.2], target: [0, 0.4, 0] },
      abdomen: { position: [2.2, 0.4, 2.2], target: [0, -0.5, 0] },
      dorsal: { position: [0.05, 4.4, 0.05], target: [0, 0.5, 0] },
      ventral: { position: [0.2, -3.4, 1.5], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "sp-osculum",
        meshId: "osculum",
        name: "Osculum & Monaxon Fringe",
        scientificTerm: "Osculum",
        region: "Head",
        position: [0, 1.32, 0],
        cameraOffset: [1.3, 0.9, 1.3],
        summary:
          "Large single apical exhalant opening ringed by a crown of needle-like calcareous spicules.",
        physiologicalFunction:
          "Expels filtered, waste-laden seawater away from the sponge so it is not re-ingested.",
        examNotes:
          "Water flow path in Porifera: Ostia (in) → Incurrent/Radial Canals → Spongocoel → Osculum (out)!",
      },
      {
        id: "sp-ostia",
        meshId: "ostia",
        name: "Dermal Body Pores (Ostia)",
        scientificTerm: "Ostia (Porocytes)",
        region: "Thorax",
        position: [0.56, 0.45, 0.2],
        cameraOffset: [1.3, 0.5, 1.3],
        summary:
          "Hundreds of minute inhalant pores perforating the entire cylindrical sponge wall.",
        physiologicalFunction:
          "Filters incoming marine water and suspended bacteria into the syconoid radial canals.",
        examNotes:
          "Phylum name Porifera literally means 'pore-bearer'—referring to these countless ostia.",
      },
      {
        id: "sp-spicules",
        meshId: "spicules",
        name: "Calcareous Spicules",
        scientificTerm: "Spiculae (CaCO₃)",
        region: "Thorax",
        position: [-0.52, 0.65, 0.25],
        cameraOffset: [1.3, 0.5, 1.2],
        summary:
          "Microscopic crystalline calcium carbonate needles (monaxon, triaxon, tetraxon) secreted by sclerocytes.",
        physiologicalFunction:
          "Forms a rigid defensive endoskeleton preventing the soft canal walls from collapsing.",
        examNotes:
          "Sponge classes are classified by spicule chemistry: Calcarea (CaCO₃), Hexactinellida (silica glass), Demospongiae (spongin/silica).",
      },
      {
        id: "sp-spongocoel",
        meshId: "dorsal_vessel",
        name: "Spongocoel & Choanocyte Canals",
        scientificTerm: "Spongocoel & Choanocyti",
        region: "Internal",
        position: [0, 0.45, 0],
        cameraOffset: [1.5, 0.7, 1.5],
        summary:
          "Central atrium lined with radial chambers packed with flagellated collar cells (choanocytes).",
        physiologicalFunction:
          "Beating choanocyte flagella pump water continuously while microvillar collars trap food particles for intracellular digestion.",
        examNotes:
          "Choanocytes are nearly identical to free-living Choanoflagellates—proving the unicellular evolutionary origin of Kingdom Animalia!",
      },
      {
        id: "sp-holdfast",
        meshId: "holdfast",
        name: "Basal Attachment Holdfast",
        scientificTerm: "Basis Fixationis",
        region: "Abdomen",
        position: [0, -0.78, 0],
        cameraOffset: [1.5, 0.3, 1.5],
        summary:
          "Narrow basal stalk cementing the sessile sponge firmly onto wave-swept coastal rocks.",
        physiologicalFunction:
          "Anchors the sponge permanently while budding new daughter cylinders asexually.",
        examNotes:
          "Totipotent archaeocytes give sponges extraordinary regenerative capacity—even dissociated cells can re-aggregate!",
      },
    ],
  },

  {
    id: "fasciola-hepatica",
    commonName: "Sheep Liver Fluke",
    scientificName: "Fasciola hepatica",
    category: "Invertebrates",
    accentColor: "#b55d4c",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Platyhelminthes",
      class: "Trematoda",
      order: "Plagiorchiida",
      family: "Fasciolidae",
      genus: "Fasciola",
      species: "F. hepatica",
    },
    metamorphosis: "Planula-Medusa Cycle",
    symmetry: "Bilateral",
    mouthparts: "Anterior Oral Sucker & Muscular Pharynx",
    wingType: "Dorsoventrally Flattened Leaf-Like Body",
    respiratorySystem: "Anaerobic & Cutaneous Surface Diffusion",
    circulatorySystem: "Absent (Highly Branched Gastrovascular Caeca)",
    skeletonType: "Acoelomate Hydrostatic Parenchyma & Syncytial Tegument",
    averageLengthMm: "20–30 mm",
    habitat: "Bile ducts of sheep/cattle (definitive host) & Lymnaea snails (intermediate host)",
    ecologicalRole:
      "Classic digenetic flatworm parasite illustrating Organ-Grade bilateral acoelomate anatomy (Phylum 3: Platyhelminthes).",
    diagnosticTraits: [
      "Leaf-like dorsoventrally flattened acoelomate body with conical anterior head lobe",
      "Two muscular attachment organs: anterior Oral Sucker and ventral Acetabulum (Ventral Sucker)",
      "Flame cells (protonephridia) operating as specialized excretory & osmoregulatory units",
      "Incomplete digestive tract (mouth but no anus) with extensively branched blind gut caeca",
    ],
    lifeCycle: [
      {
        stage: "Miracidium Larva",
        duration: "24 hours",
        description:
          "Ciliated aquatic larva hatches from egg and penetrates a freshwater Lymnaea pond snail.",
      },
      {
        stage: "Sporocyst → Redia → Cercaria",
        duration: "5–7 weeks",
        description:
          "Massive asexual amplification inside the snail produces tailed swimming cercariae.",
      },
      {
        stage: "Metacercaria Cyst",
        duration: "Months on wet grass",
        description:
          "Encysts on riverside vegetation until grazed by a ruminant definitive host.",
      },
      {
        stage: "Hermaphroditic Adult Fluke",
        duration: "Years in bile ducts",
        description:
          "Migrates to liver bile ducts, maturing into a self/cross-fertilizing leaf-like adult.",
      },
    ],
    cameraPresets: {
      whole: { position: [0.6, 3.3, 2.8], target: [0, 0.0, 0] },
      head: { position: [0.8, 1.6, 2.1], target: [0, 0.05, 1.35] },
      thorax: { position: [1.5, 1.8, 1.2], target: [0, 0.05, 0.35] },
      abdomen: { position: [1.6, 1.8, -1.8], target: [0, 0.0, -0.75] },
      dorsal: { position: [0.05, 4.4, 0.05], target: [0, 0, 0] },
      ventral: { position: [0.05, -3.6, 0.2], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "fl-oral-sucker",
        meshId: "oral_sucker",
        name: "Oral Sucker & Cephalic Cone",
        scientificTerm: "Acetabulum Orale",
        region: "Head",
        position: [0, 0.08, 1.48],
        cameraOffset: [1.0, 1.0, 1.1],
        summary:
          "Muscular cup-shaped anterior sucker encircling the mouth at the tip of the conical head lobe.",
        physiologicalFunction:
          "Anchors to bile-duct walls while a muscular pharynx pumps blood, bile, and epithelial tissue inward.",
        examNotes:
          "First phylum to evolve bilateral symmetry, cephalization, and triploblastic mesoderm!",
      },
      {
        id: "fl-ventral-sucker",
        meshId: "ventral_sucker",
        name: "Ventral Sucker (Acetabulum)",
        scientificTerm: "Acetabulum Ventrale",
        region: "Thorax",
        position: [0, -0.06, 0.88],
        cameraOffset: [1.1, -1.1, 1.0],
        summary:
          "Larger non-feeding muscular suction cup located ventrally behind the head cone.",
        physiologicalFunction:
          "Clamps tightly against bile-duct currents so the fluke is never flushed out of the liver.",
        examNotes:
          "Presence of paired oral + ventral suckers is diagnostic of Class Trematoda (flukes).",
      },
      {
        id: "fl-tegument",
        meshId: "flat_body",
        name: "Dorsoventrally Flattened Body & Tegument",
        scientificTerm: "Tegumentum Syncytiale",
        region: "Abdomen",
        position: [0, 0.06, -0.15],
        cameraOffset: [1.8, 1.6, 1.2],
        summary:
          "Thin, leaf-shaped acoelomate body coated in a protective, enzyme-resistant living syncytial tegument.",
        physiologicalFunction:
          "Flat geometry keeps every cell close to the surface for diffusion; tegument resists host digestive enzymes and immune attack.",
        examNotes:
          "Phylum name Platyhelminthes means 'flat-worm' (platy = flat, helminth = worm).",
      },
      {
        id: "fl-flame-cells",
        meshId: "dorsal_vessel",
        name: "Flame Cells (Protonephridia)",
        scientificTerm: "Protonephridia (Solenocyti)",
        region: "Internal",
        position: [0.32, 0.08, -0.35],
        cameraOffset: [1.4, 1.5, 0.9],
        summary:
          "Network of excretory tubules capped by hollow bulb cells containing flickering tufts of cilia.",
        physiologicalFunction:
          "Flickering cilia (resembling a candle flame under microscopy) draw metabolic wastes and excess water toward the posterior excretory pore.",
        examNotes:
          "Exam staple! Flame cells = Platyhelminthes; Nephridia = Annelida; Malpighian tubules = Insects!",
      },
      {
        id: "fl-branched-gut",
        meshId: "digestive_tract",
        name: "Branched Incomplete Gut",
        scientificTerm: "Intestinum Ramosum",
        region: "Internal",
        position: [0, 0.06, -0.1],
        cameraOffset: [1.5, 1.6, 0.9],
        summary:
          "Bifurcated blind-ending intestine branching throughout the flattened leaf body (no anus).",
        physiologicalFunction:
          "Delivers digested nutrients directly into surrounding tissues in the absence of a blood circulatory system.",
        examNotes:
          "Notice that Tapeworms (Class Cestoda) went even further and completely lost their entire gut!",
      },
    ],
  },

  {
    id: "ascaris-lumbricoides",
    commonName: "Giant Roundworm (Ascaris)",
    scientificName: "Ascaris lumbricoides",
    category: "Invertebrates",
    accentColor: "#d99b82",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Nematoda",
      class: "Chromadorea",
      order: "Ascaridida",
      family: "Ascarididae",
      genus: "Ascaris",
      species: "A. lumbricoides",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Tri-Radiate Denticulate Lips & Muscular Pharynx",
    wingType: "Sinusoidal Longitudinal-Muscle Whip Motion",
    respiratorySystem: "Cutaneous Diffusion & Facultative Anaerobiosis",
    circulatorySystem: "Absent (Pressurized Pseudocoelomic Fluid)",
    skeletonType: "Hydrostatic Pseudocoelom + Tough Elastin/Collagen Cuticle",
    averageLengthMm: "150–350 mm",
    habitat: "Human small intestine lumen (monogenetic direct host cycle)",
    ecologicalRole:
      "Classic unsegmented pseudocoelomate model organism illustrating Organ-System Grade anatomy (Phylum 4: Nematoda).",
    diagnosticTraits: [
      "Smooth, cylindrical, unsegmented worm tapering at both ends (round in cross-section)",
      "Tough, flexible non-cellular elastin/collagen cuticle shed 4 times via ecdysis",
      "True fluid-filled Pseudocoelom acting as a high-pressure hydrostatic skeleton",
      "Complete one-way alimentary canal (mouth → muscular pharynx → straight intestine → anus) + sexual dimorphism",
    ],
    lifeCycle: [
      {
        stage: "Embryonated Egg",
        duration: "2–4 weeks in soil",
        description:
          "Thick mammillated eggshell resists desiccation and chemicals for years in moist soil.",
      },
      {
        stage: "Tissue-Migrating Larvae (L2–L4)",
        duration: "2–3 weeks",
        description:
          "Hatches in intestine, migrates via portal blood → liver → lungs → trachea, and is swallowed back to the small intestine.",
      },
      {
        stage: "Dioecious Adult Roundworm",
        duration: "1–2 years",
        description:
          "Separate sexes (males smaller with a hooked tail and copulatory spicules; females lay up to 200,000 eggs/day).",
      },
    ],
    cameraPresets: {
      whole: { position: [3.2, 2.2, 3.2], target: [0, 0.1, 0] },
      head: { position: [1.6, 1.0, 2.2], target: [0.85, 0.15, 0.9] },
      thorax: { position: [2.2, 1.4, 1.6], target: [0, 0.12, 0] },
      abdomen: { position: [-1.8, 1.0, -2.0], target: [-0.85, 0.08, -0.75] },
      dorsal: { position: [0.05, 4.6, 0.05], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -3.6, 1.2], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "as-lips",
        meshId: "mouth_lips",
        name: "Tri-Radiate Mouth Lips",
        scientificTerm: "Labia Triradiata",
        region: "Head",
        position: [1.18, 0.12, 0.96],
        cameraOffset: [1.1, 0.65, 1.0],
        summary:
          "Three finely toothed sensory lips (1 dorsal, 2 ventrolateral) guarding the anterior terminal mouth.",
        physiologicalFunction:
          "Draws liquid chyme from the host intestine via a pumping tri-radiate muscular pharynx.",
        examNotes:
          "Nematodes belong to Superphylum Ecdysozoa (alongside Arthropods) because both molt a protective cuticle!",
      },
      {
        id: "as-cuticle",
        meshId: "cuticle_body",
        name: "Unsegmented Elastin Cuticle Body",
        scientificTerm: "Cuticula Elastica",
        region: "Thorax",
        position: [0.0, 0.18, 0.05],
        cameraOffset: [1.8, 1.2, 1.6],
        summary:
          "Smooth, cylindrical, glossy cream-pink unsegmented body lacking circular muscles or cilia.",
        physiologicalFunction:
          "Crossed collagen/elastin cuticle withstands extreme internal hydrostatic pressure and protects against host trypsin.",
        examNotes:
          "Because Nematodes possess ONLY longitudinal muscles (no circular muscles), they move with a signature C-shaped thrashing whip motion!",
      },
      {
        id: "as-tail-hook",
        meshId: "tail_hook",
        name: "Tapered Posterior & Copulatory Hook",
        scientificTerm: "Spiculae Copulatoriae",
        region: "Abdomen",
        position: [-1.15, 0.08, -0.78],
        cameraOffset: [1.2, 0.65, -1.0],
        summary:
          "Curved posterior tip (ventrally hooked in males with paired penial spicules; straight in larger females).",
        physiologicalFunction:
          "Anchors during internal fertilization and houses the subterminal anus/cloaca.",
        examNotes:
          "Sexual dimorphism is clear in Ascaris: females are longer and straight-tailed; males are shorter with a curved tail hook.",
      },
      {
        id: "as-pseudocoelom",
        meshId: "dorsal_vessel",
        name: "Fluid-Filled Pseudocoelom",
        scientificTerm: "Pseudocoeloma",
        region: "Internal",
        position: [0.1, 0.18, 0.0],
        cameraOffset: [1.7, 1.1, 1.5],
        summary:
          "Body cavity situated between mesodermal body wall and endodermal gut—NOT completely lined by mesoderm.",
        physiologicalFunction:
          "Acts as a pressurized hydrostatic skeleton opposing longitudinal muscles and distributes nutrients internally.",
        examNotes:
          "Classic zoology coelom triad: Acoelomate (Platyhelminthes) → Pseudocoelomate (Nematoda) → Eucoelomate (Annelida to Chordata)!",
      },
      {
        id: "as-complete-gut",
        meshId: "digestive_tract",
        name: "Complete Tube-Within-a-Tube Gut",
        scientificTerm: "Canalis Alimentarius Completus",
        region: "Internal",
        position: [-0.25, 0.14, -0.15],
        cameraOffset: [1.6, 1.0, 1.4],
        summary:
          "Straight, non-muscular one-way digestive tube running continuously from anterior mouth to posterior anus.",
        physiologicalFunction:
          "Enables specialized sequential food processing without mixing incoming meals and outgoing waste.",
        examNotes:
          "First major phylum on our 9-phylum ladder to establish a complete mouth-to-anus alimentary canal!",
      },
    ],
  },

  {
    id: "metaphire-posthuma",
    commonName: "Indian Earthworm (Metaphire)",
    scientificName: "Metaphire posthuma",
    category: "Invertebrates",
    accentColor: "#9c4e38",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Annelida",
      class: "Clitellata (Oligochaeta)",
      order: "Crassiclitellata",
      family: "Megascolecidae",
      genus: "Metaphire (Pheretima)",
      species: "M. posthuma",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Prostomium & Muscular Pumping Pharynx",
    wingType: "Peristaltic Hydrostatic Burrowing & Chitinous Setae",
    respiratorySystem: "Moist Cutaneous Skin Respiration (Hemoglobin in Plasma)",
    circulatorySystem: "Closed — Dorsal/Ventral Vessels + 4–5 Pairs of Aortic Hearts",
    skeletonType: "Segmented Hydrostatic True Eucoelom",
    averageLengthMm: "120–180 mm (100–120 segments)",
    habitat: "Moist organic-rich alluvial garden and agricultural soils",
    ecologicalRole:
      "'Farmer's friend' ecosystem engineer aerating soil and producing humus casts; textbook Phylum 6 (Annelida) model.",
    diagnosticTraits: [
      "Ring-like true metameric segmentation (100–120 annuli divided internally by muscular septa)",
      "Prominent thickened glandular collar (Clitellum) on segments 14–16 secreting egg cocoons",
      "Rings of microscopic chitinous bristles (setae) gripping burrow walls during peristalsis",
      "Segmental Nephridia for nitrogenous excretion + true Closed blood circulatory system with red hemoglobin plasma",
    ],
    lifeCycle: [
      {
        stage: "Reciprocal Mating",
        duration: "Hours (nocturnal)",
        description:
          "Hermaphroditic adults align head-to-tail to exchange sperm into paired spermathecae.",
      },
      {
        stage: "Clitellar Cocoon",
        duration: "2–3 weeks",
        description:
          "Clitellum secretes a mucous-chitin sleeve that slides forward, collecting eggs and sperm before sealing into a soil cocoon.",
      },
      {
        stage: "Direct Juvenile → Adult",
        duration: "2–4 years",
        description:
          "Miniature segmented worms hatch directly without a larval stage, enriching topsoil with castings.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.4, 2.0, 3.2], target: [0, 0.05, 0] },
      head: { position: [1.5, 1.0, 2.5], target: [0, 0.1, 1.45] },
      thorax: { position: [1.8, 1.1, 1.5], target: [0, 0.12, 0.58] },
      abdomen: { position: [2.2, 1.1, -2.2], target: [0, 0.08, -1.0] },
      dorsal: { position: [0.05, 4.6, 0.05], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -3.5, 1.3], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "an-prostomium",
        meshId: "prostomium",
        name: "Prostomium & Anterior Mouth",
        scientificTerm: "Prostomium & Peristomium",
        region: "Head",
        position: [0, 0.1, 1.62],
        cameraOffset: [1.1, 0.65, 1.1],
        summary:
          "Fleshy sensory lip overhanging the mouth on segment 1 (peristomium) used to wedge open soil crevices.",
        physiologicalFunction:
          "Rich in light-sensitive photoreceptors and chemoreceptors guiding nocturnal leaf-litter foraging.",
        examNotes:
          "Earthworms have NO eyes, yet photoreceptors in the prostomium trigger rapid retreat from bright daylight.",
      },
      {
        id: "an-clitellum",
        meshId: "clitellum",
        name: "Glandular Clitellum (Segments 14–16)",
        scientificTerm: "Clitellum",
        region: "Thorax",
        position: [0, 0.14, 0.65],
        cameraOffset: [1.3, 0.8, 1.0],
        summary:
          "Smooth, swollen paler-ochre glandular band wrapping around segments 14, 15, and 16.",
        physiologicalFunction:
          "Secretes the albumen-filled protective cocoon around fertilized ova during reproduction.",
        examNotes:
          "Diagnostic feature of Class Clitellata (earthworms & leeches); in Metaphire posthuma, it always spans segments 14–16!",
      },
      {
        id: "an-metameres",
        meshId: "segmented_body",
        name: "Metameric Ring Segments & Setae",
        scientificTerm: "Metameres (Annuli) & Setae",
        region: "Abdomen",
        position: [0, 0.1, -0.55],
        cameraOffset: [1.8, 1.0, -0.5],
        summary:
          "Moist glossy reddish-brown body divided into ring-like true segments encircled by tiny gripping setae bristles.",
        physiologicalFunction:
          "Antagonistic circular & longitudinal muscles alternate segment-by-segment while setae anchor into soil for peristaltic burrowing.",
        examNotes:
          "Phylum name Annelida comes from Latin 'annulus' (little ring)—first phylum with true internal & external metamerism!",
      },
      {
        id: "an-hearts",
        meshId: "dorsal_vessel",
        name: "Closed Circulation & Aortic Hearts",
        scientificTerm: "Vas Dorsale & Corda Lateralia",
        region: "Internal",
        position: [0, 0.16, 0.95],
        cameraOffset: [1.4, 0.8, 1.0],
        summary:
          "True closed blood vascular system with dorsal/ventral vessels bridged by paired pulsing lateral hearts.",
        physiologicalFunction:
          "Pumps crimson hemoglobin-rich blood plasma directly beneath the moist epidermis for cutaneous gas exchange.",
        examNotes:
          "Note an exam favorite: Earthworm hemoglobin is dissolved directly in blood PLASMA (not inside red blood cells like vertebrates!).",
      },
      {
        id: "an-nephridia",
        meshId: "digestive_tract",
        name: "Segmental Nephridia & Typhlosole Gut",
        scientificTerm: "Nephridia & Typhlosolis",
        region: "Internal",
        position: [0, 0.08, -0.25],
        cameraOffset: [1.5, 0.8, -0.2],
        summary:
          "Coiled excretory tubules (nephridia) repeated across segments alongside a muscular gizzard and folded typhlosole intestine.",
        physiologicalFunction:
          "Nephridia filter nitrogenous waste from coelomic fluid; the dorsal intestinal fold (typhlosole) vastly expands nutrient absorption.",
        examNotes:
          "Nephridia = Annelida excretory organ (contrast with Platyhelminthes flame cells and Insect Malpighian tubules).",
      },
    ],
  },
  {
    id: "panthera-tigris",
    commonName: "Royal Bengal Tiger",
    scientificName: "Panthera tigris",
    category: "Vertebrates",
    accentColor: "#d97706",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Mammalia",
      order: "Carnivora",
      family: "Felidae",
      genus: "Panthera",
      species: "P. tigris",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Hyper-Carnivorous Dentition (Canines & Carnassials)",
    wingType: "Apterous (Digitigrade Quadruped)",
    respiratorySystem: "High-Capacity Alveolar Mammalian Lungs & Diaphragm",
    circulatorySystem: "Closed — 4-Chambered Endothermic Double Circuit",
    skeletonType: "Flexible Ossified Felid Endoskeleton & Retractable Claws",
    averageLengthMm: "2,700–3,100 mm (with tail)",
    habitat: "Sundarbans mangrove estuaries, tropical moist forests & tall grasslands",
    ecologicalRole:
      "Apex umbrella carnivore regulating ungulate herbivores across South Asian mangrove and forest ecosystems.",
    diagnosticTraits: [
      "Unique disruptive vertical black-on-ochre stripes extending even onto the underlying skin",
      "Digitigrade posture (walks on padded toes) with spring-retractable keratinous claws",
      "Massive 7.5 cm upper canines paired with scissor-like carnassial shearing premolars",
      "Tapetum lucidum reflective eye layer grants 6× superior nocturnal ambush vision",
    ],
    lifeCycle: [
      {
        stage: "Altricial Blind Cubs",
        duration: "0–3 months (103-day gestation)",
        description:
          "Born blind and helpless in sheltered mangrove/forest dens; completely reliant on maternal milk.",
      },
      {
        stage: "Subadult Stalking Apprenticeship",
        duration: "3–24 months",
        description:
          "Learns stealth ambush hunting, swimming across tidal creeks, and scent-marking territorial boundaries.",
      },
      {
        stage: "Solitary Apex Adult",
        duration: "10–15 years (wild)",
        description:
          "Establishes vast home ranges patrolled via infrasonic roars and territorial scrapes.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.3, 2.2, 3.6], target: [0, 0.25, 0] },
      head: { position: [1.5, 1.0, 2.9], target: [0, 0.55, 1.35] },
      thorax: { position: [2.8, 1.2, 0.9], target: [0, 0.42, 0.35] },
      abdomen: { position: [2.8, 1.3, -2.0], target: [0, 0.36, -0.85] },
      dorsal: { position: [0.05, 5.8, 0.1], target: [0, 0.25, 0] },
      ventral: { position: [0.2, -3.9, 1.2], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "tg-skull",
        meshId: "skull_head",
        name: "Felid Skull & Binocular Eyes",
        scientificTerm: "Cranium Felidae & Tapetum Lucidum",
        region: "Head",
        position: [0, 0.65, 1.42],
        cameraOffset: [1.5, 0.7, 1.5],
        summary:
          "Shortened high-torque carnivore skull with forward-facing binocular amber eyes and rounded white-spotted ears.",
        physiologicalFunction:
          "Wide zygomatic arches anchor huge temporalis jaw muscles for a ~1,050 PSI bite; white ear ocelli signal cubs in dense cover.",
        examNotes:
          "Unlike omnivorous bears, obligate carnivores have shortened rostra that maximize mechanical leverage at the canines.",
      },
      {
        id: "tg-jaws",
        meshId: "jaws",
        name: "Canines & Carnassial Shears",
        scientificTerm: "Dentes Canini & Dentes Sectorii",
        region: "Head",
        position: [0, 0.48, 1.82],
        cameraOffset: [1.4, 0.5, 1.3],
        summary:
          "Elongated pressure-sensing canine fangs and blade-like carnassial cheek teeth (P4/M1) lacking grinding surfaces.",
        physiologicalFunction:
          "Nerve-rich periodontal ligaments inside the canines feel intervertebral gaps to deliver a precise killing bite.",
        examNotes:
          "Carnassial teeth (upper 4th premolar + lower 1st molar) are the defining dental hallmark of Order Carnivora.",
      },
      {
        id: "tg-torso",
        meshId: "torso",
        name: "Striped Disruptive Pelage",
        scientificTerm: "Pelage & Camouflage Pigmentation",
        region: "Thorax",
        position: [0, 0.58, 0.1],
        cameraOffset: [2.2, 0.9, 1.4],
        summary:
          "Tawny-orange coat patterned with individually unique vertical black stripes that break up the tiger's silhouette in vertical reeds.",
        physiologicalFunction:
          "Because deer prey are dichromatic (red-green colorblind), orange fur blends seamlessly into green forest foliage!",
        examNotes:
          "Great exam biology fact: Tigers look orange to trichromatic primates, but appear olive-green camouflaged to dichromatic ungulate prey.",
      },
      {
        id: "tg-limbs",
        meshId: "limbs",
        name: "Digitigrade Limbs & Retractable Claws",
        scientificTerm: "Pedes Digitigradi & Ungues Retractiles",
        region: "Thorax",
        position: [0.46, -0.45, 0.68],
        cameraOffset: [1.8, 0.5, 1.4],
        summary:
          "Muscular forelimbs built for grappling prey, walking silently on digitigrade toe pads with elastic-sheathed razor claws.",
        physiologicalFunction:
          "Keeping claws retracted during stalking preserves needle-sharp tips and allows silent approach.",
        examNotes:
          "Contrast Bear (plantigrade = flat-footed) vs. Tiger (digitigrade = walking on toes) vs. Deer (unguligrade = hooves).",
      },
      {
        id: "tg-tail",
        meshId: "tail",
        name: "Ringed Counterbalance Tail",
        scientificTerm: "Cauda Felina",
        region: "Abdomen",
        position: [0, 0.52, -1.95],
        cameraOffset: [1.8, 0.8, -1.4],
        summary:
          "Meter-long muscular ringed tail acting as a dynamic rudder during high-speed pounces and tight turns.",
        physiologicalFunction:
          "Shifts angular momentum mid-leap and communicates mood visually to conspecifics.",
        examNotes:
          "Notice the tiger's post-anal tail contains 20–26 caudal vertebrae—a classic retained Chordate synapomorphy.",
      },
      {
        id: "tg-heart",
        meshId: "dorsal_vessel",
        name: "4-Chambered Carnivore Heart",
        scientificTerm: "Cor Felinum (Double Circuit)",
        region: "Internal",
        position: [0.04, 0.34, 0.45],
        cameraOffset: [1.5, 0.6, 1.1],
        summary:
          "Thick-walled endothermic 4-chambered heart driving complete pulmonary and systemic double circulation (~65 bpm resting).",
        physiologicalFunction:
          "Delivers pressurized oxygenated hemoglobin blood to explosive fast-twitch glycolytic skeletal muscles during sprints.",
        examNotes:
          "Complete interventricular septum prevents any mixing of oxygenated and deoxygenated blood.",
      },
      {
        id: "tg-lungs",
        meshId: "digestive_tract",
        name: "Alveolar Lungs & Short Carnivore Gut",
        scientificTerm: "Pulmones & Tractus Digestivus",
        region: "Internal",
        position: [0.22, 0.42, 0.25],
        cameraOffset: [1.6, 0.7, 0.9],
        summary:
          "Multi-lobed spongy alveolar lungs paired with a compact, highly acidic stomach and short protein-digesting intestine.",
        physiologicalFunction:
          "Obligate carnivores digest nutrient-dense meat rapidly without needing bulky herbivore fermentation chambers.",
        examNotes:
          "Compare the Tiger's short carnivorous intestine with the Green Sea Turtle's long coiled herbivorous seagrass gut!",
      },
      {
        id: "tg-spine",
        meshId: "ventral_nerve_cord",
        name: "Flexible Spine & Felid Cerebrum",
        scientificTerm: "Columna Vertebralis & Encephalon",
        region: "Internal",
        position: [0, 0.62, -0.25],
        cameraOffset: [1.8, 0.8, 0.6],
        summary:
          "Spring-like arched vertebral column with intervertebral discs and enlarged visual/motor cortex.",
        physiologicalFunction:
          "Flexes and extends like a coiled spring to double stride length during 60 km/h ambush bursts.",
        examNotes:
          "Felids possess a reduced, floating clavicle embedded in muscle, freeing the scapula for maximal forelimb reach.",
      },
    ],
  },
  {
    id: "ophiophagus-hannah",
    commonName: "King Cobra",
    scientificName: "Ophiophagus hannah",
    category: "Vertebrates",
    accentColor: "#a16207",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Reptilia",
      order: "Squamata",
      family: "Elapidae",
      genus: "Ophiophagus",
      species: "O. hannah",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Fixed Proteroglyphous Hollow Venom Fangs",
    wingType: "Apterous (Limbless Serpentine Locomotion)",
    respiratorySystem: "Elongated Single Functional Right Lung & Tracheal Lung",
    circulatorySystem: "Closed — 3-Chambered Reptilian Incomplete Double Circuit",
    skeletonType: "Hyper-Flexible Ossified Spine (~250+ Vertebrae & Mobile Ribs)",
    averageLengthMm: "3,500–5,500 mm",
    habitat: "South & Southeast Asian bamboo thickets, mangrove swamps & humid rainforests",
    ecologicalRole:
      "World's longest venomous snake and specialized ophiophagous (snake-eating) apex reptile predator.",
    diagnosticTraits: [
      "Flared cervical threat hood supported by elongated mobile anterior thoracic ribs",
      "Fixed front hollow proteroglyphous fangs injecting potent postsynaptic neurotoxic venom",
      "Forked chemosensory tongue delivering airborne scent molecules to the roof-of-mouth Jacobson's (vomeronasal) organ",
      "Asymmetric serpentine viscera: elongated single functional right lung while the left lung is vestigial",
    ],
    lifeCycle: [
      {
        stage: "Leaf-Mound Egg Nest",
        duration: "60–80 days incubation",
        description:
          "The ONLY snake species on Earth that constructs and aggressively guards an elevated dead-leaf nest mound!",
      },
      {
        stage: "Banded Venomous Hatchling",
        duration: "1–3 years",
        description:
          "Emerges ~50 cm long with bright yellow-and-black warning chevrons and fully potent neurotoxin.",
      },
      {
        stage: "Adult Elapid Predator",
        duration: "15–20 years",
        description:
          "Can rear one-third of its body upright to eye level while flaring its iconic banded hood.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.8, 2.5, 3.8], target: [0, 0.35, 0] },
      head: { position: [1.5, 1.45, 2.3], target: [0, 1.12, 0.62] },
      thorax: { position: [2.2, 1.1, 1.8], target: [0, 0.72, 0.4] },
      abdomen: { position: [2.6, 1.4, -1.6], target: [0, 0.0, -0.35] },
      dorsal: { position: [0.05, 5.8, 0.15], target: [0, 0.2, 0] },
      ventral: { position: [0.2, -3.5, 1.4], target: [0, 0.1, 0] },
    },
    parts: [
      {
        id: "kc-head",
        meshId: "skull_head",
        name: "Kinetic Skull & Proteroglyphous Fangs",
        scientificTerm: "Cranium Kineticum & Venom Fangs",
        region: "Head",
        position: [0, 1.18, 0.78],
        cameraOffset: [1.3, 0.5, 1.3],
        summary:
          "Loosely articulated kinetic skull with independent left/right lower mandibles and fixed anterior venom fangs.",
        physiologicalFunction:
          "Allows swallowing prey wider than the cobra's own head while injecting fast-acting alpha-neurotoxins.",
        examNotes:
          "Elapidae (Cobras, Mambas, Kraits) have fixed front proteroglyphous fangs—contrast with folding solenoglyphous viper fangs.",
      },
      {
        id: "kc-tongue",
        meshId: "jaws",
        name: "Forked Chemosensory Tongue",
        scientificTerm: "Lingua Bifurcata & Organum Vomeronasale",
        region: "Head",
        position: [0, 1.1, 1.14],
        cameraOffset: [1.1, 0.4, 1.1],
        summary:
          "Bifurcated tongue flicking rapidly to sample stereo chemical scent trails in air and along the forest floor.",
        physiologicalFunction:
          "Each fork tip delivers molecules to separate left/right chambers of Jacobson's organ, enabling directional scent tracking.",
        examNotes:
          "Snakes have no external ears or movable eyelids (eyes are sealed beneath a clear keratinous spectacle scale shed during ecdysis).",
      },
      {
        id: "kc-hood",
        meshId: "hood",
        name: "Flared Cervical Threat Hood",
        scientificTerm: "Costae Cervicales Extensae",
        region: "Thorax",
        position: [0, 0.78, 0.56],
        cameraOffset: [1.6, 0.6, 1.4],
        summary:
          "Wide laterally flattened neck hood spread by rotating elongated cervical ribs outward beneath banded keratin scales.",
        physiologicalFunction:
          "Intimidates rival predators and displays high-contrast pale ventral chevrons before resorting to costly venom strikes.",
        examNotes:
          "Reptilian scales are epidermal keratin folds—unlike fish dermal bony scales—minimizing terrestrial water loss.",
      },
      {
        id: "kc-coils",
        meshId: "torso",
        name: "Imbricate Scales & Serpentine Coils",
        scientificTerm: "Squamae Imbricatae & Ventral Scutes",
        region: "Abdomen",
        position: [0.55, -0.18, -0.35],
        cameraOffset: [2.0, 1.0, 1.2],
        summary:
          "Overlapping olive-bronze dorsal scales paired with broad transverse belly scutes driving lateral undulation.",
        physiologicalFunction:
          "Ventral scales catch microscopic ground irregularities so S-wave muscular waves propel the limbless body silently.",
        examNotes:
          "Squamata periodically shed their entire keratinous epidermis in one piece (ecdysis) to grow and remove ectoparasites.",
      },
      {
        id: "kc-heart",
        meshId: "dorsal_vessel",
        name: "3-Chambered Serpentine Heart",
        scientificTerm: "Cor Triloculare (Squamata)",
        region: "Internal",
        position: [0, 0.48, 0.36],
        cameraOffset: [1.5, 0.6, 1.2],
        summary:
          "Mobile 3-chambered reptilian heart positioned roughly 20–25% down the body length to maintain cranial blood pressure when rearing upright.",
        physiologicalFunction:
          "Diverts blood dynamically between pulmonary and systemic arches and shifts slightly aside as bulky prey passes down the esophagus.",
        examNotes:
          "Rearing arboreal & cobra species evolved hearts closer to the head to prevent fainting against gravity!",
      },
      {
        id: "kc-lung",
        meshId: "digestive_tract",
        name: "Elongated Right Lung & Linear Viscera",
        scientificTerm: "Pulmo Dexter Elongatus & Hepar",
        region: "Internal",
        position: [0.22, -0.16, 0.05],
        cameraOffset: [1.8, 0.8, 1.2],
        summary:
          "Single highly elongated right lung extending down the body cavity alongside a linear liver and stretchable stomach.",
        physiologicalFunction:
          "Cylindrical serpentine anatomy packs paired organs asymmetrically in tandem; the left lung is reduced or absent.",
        examNotes:
          "Classic comparative anatomy exam question: Why do snakes usually have only one functional lung? To fit inside a narrow tubular body!",
      },
      {
        id: "kc-spine",
        meshId: "ventral_nerve_cord",
        name: "250+ Articulated Vertebrae & Venom Glands",
        scientificTerm: "Columna Vertebralis & Glandulae Veneniferae",
        region: "Internal",
        position: [-0.35, -0.14, -0.55],
        cameraOffset: [1.8, 0.9, 0.8],
        summary:
          "Hundreds of ball-and-socket procoelous vertebrae paired with modified parotid salivary venom glands behind the eyes.",
        physiologicalFunction:
          "Zygosphene-zygantrum accessory joints prevent axial twisting while allowing extreme lateral S-coiling.",
        examNotes:
          "Snake venom glands are evolutionarily modified salivary glands (Duvernoy's / parotid homologs).",
      },
    ],
  },
  {
    id: "tursiops-truncatus",
    commonName: "Bottlenose Dolphin",
    scientificName: "Tursiops truncatus",
    category: "Vertebrates",
    accentColor: "#0284c7",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Mammalia",
      order: "Artiodactyla (Cetacea)",
      family: "Delphinidae",
      genus: "Tursiops",
      species: "T. truncatus",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Homodont Conical Peg-Like Fish-Gripping Teeth",
    wingType: "Hydrofoil Pectoral Flippers & Horizontal Tail Flukes",
    respiratorySystem: "Dorsal Blowhole & High-Myoglobin Collapsible Alveolar Lungs",
    circulatorySystem: "Closed — 4-Chambered Diving Heart (Bradycardia Reflex)",
    skeletonType: "Ossified Marine Mammalian Endoskeleton (Pentadactyl Flippers)",
    averageLengthMm: "2,500–3,800 mm",
    habitat: "Warm-temperate & tropical coastal shelves, estuaries & pelagic oceans",
    ecologicalRole:
      "Highly social echolocating marine mammal predator; textbook model of convergent evolution with sharks.",
    diagnosticTraits: [
      "Horizontal muscular tail flukes beat UP-AND-DOWN (contrast with a Shark's vertical side-to-side tail!)",
      "Fat-filled acoustic forehead Melon focuses ultrasonic echolocation clicks up to 150 kHz",
      "Single dorsal muscular Blowhole (migrated nostril) enabling 80%+ lung gas exchange in 0.3 seconds",
      "Pectoral flippers conceal 5-fingered mammalian pentadactyl hand bones—proof of terrestrial ancestry",
    ],
    lifeCycle: [
      {
        stage: "Tail-First Neonatal Calf",
        duration: "0–18 months nursing (12-month gestation)",
        description:
          "Born tail-first so the mother can lift the newborn to the surface for its very first breath.",
      },
      {
        stage: "Pod Juvenile & Acoustic Learning",
        duration: "2–8 years",
        description:
          "Develops a lifelong unique 'signature whistle' name and learns cooperative mud-ring herding.",
      },
      {
        stage: "Adult Echolocating Cetacean",
        duration: "40–50+ years",
        description:
          "Sleeps unihemispherically—resting half the brain at a time while the other half surfaces to breathe!",
      },
    ],
    cameraPresets: {
      whole: { position: [4.2, 2.1, 3.6], target: [0, 0.2, 0] },
      head: { position: [1.8, 1.0, 3.1], target: [0, 0.25, 1.45] },
      thorax: { position: [2.7, 1.3, 1.0], target: [0, 0.25, 0.25] },
      abdomen: { position: [2.8, 1.3, -2.5], target: [0, 0.15, -1.4] },
      dorsal: { position: [0.05, 5.9, 0.1], target: [0, 0.15, 0] },
      ventral: { position: [0.2, -4.0, 1.2], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "dl-melon",
        meshId: "melon_head",
        name: "Acoustic Melon & Rostrum",
        scientificTerm: "Organum Melonis & Rostrum",
        region: "Head",
        position: [0, 0.36, 1.52],
        cameraOffset: [1.5, 0.7, 1.5],
        summary:
          "Specialized lipid-lens forehead (melon) above an elongated beak containing 80–100 conical interlocking teeth.",
        physiologicalFunction:
          "Focuses nasal phonic-lip clicks into a directional sonar beam; returning echoes travel via the fat-filled lower jaw to the inner ear.",
        examNotes:
          "Cetacean echolocation is a classic convergent bio-sonar parallel with microbats.",
      },
      {
        id: "dl-blowhole",
        meshId: "blowhole",
        name: "Dorsal Muscular Blowhole",
        scientificTerm: "Spiraculum (Naris Dorsalis)",
        region: "Head",
        position: [0, 0.56, 1.08],
        cameraOffset: [1.4, 0.9, 1.2],
        summary:
          "Migrated nasal opening atop the cranium sealed tightly by a muscular plug during dives.",
        physiologicalFunction:
          "Completely separates airway from esophagus so dolphins can swallow fish underwater without aspirating seawater.",
        examNotes:
          "Odontocetes (toothed whales/dolphins) have 1 blowhole; Mysticetes (baleen whales) have paired 2 blowholes.",
      },
      {
        id: "dl-dorsal",
        meshId: "dorsal_fin",
        name: "Falcate Dorsal Fin",
        scientificTerm: "Pinna Dorsalis (Fibrous Keel)",
        region: "Thorax",
        position: [0, 0.94, -0.05],
        cameraOffset: [1.8, 0.9, 1.2],
        summary:
          "Swept-back bone-free fibrous connective-tissue keel housing countercurrent heat-exchange blood vessels.",
        physiologicalFunction:
          "Prevents roll instability during turns and radiates excess metabolic heat after rapid swims.",
        examNotes:
          "Dolphin dorsal fin vs. Shark dorsal fin is the textbook example of Analogous Structures (convergent evolution)!",
      },
      {
        id: "dl-flippers",
        meshId: "pectoral_fins",
        name: "Pentadactyl Pectoral Flippers",
        scientificTerm: "Pinnae Pectorales (Homologous Forelimb)",
        region: "Thorax",
        position: [0.85, -0.18, 0.55],
        cameraOffset: [1.8, 0.6, 1.3],
        summary:
          "Curved hydrofoil steering flippers containing humerus, radius, ulna, and 5 finger digits inside blubber-wrapped skin.",
        physiologicalFunction:
          "Provides pitch, banking, and braking control while revealing evolutionary homology with land-mammal arms.",
        examNotes:
          "Dolphin flipper, Bat wing, and Human hand are HOMOLOGOUS structures (shared tetrapod ancestor, divergent functions).",
      },
      {
        id: "dl-flukes",
        meshId: "caudal_fin",
        name: "Horizontal Tail Flukes",
        scientificTerm: "Pinna Caudalis Horizontalis",
        region: "Abdomen",
        position: [0, 0.08, -2.25],
        cameraOffset: [1.9, 0.9, -1.6],
        summary:
          "Broad horizontal collagenous tail blades powered by massive dorsal-ventral spinal muscles.",
        physiologicalFunction:
          "Beats vertically (reflecting ancestral galloping mammal spine flexion) to propel dolphins past 35 km/h.",
        examNotes:
          "Instant Shark vs. Dolphin ID: Sharks have VERTICAL tail fins; Dolphins/Whales have HORIZONTAL tail flukes!",
      },
      {
        id: "dl-heart",
        meshId: "dorsal_vessel",
        name: "4-Chambered Diving Heart",
        scientificTerm: "Cor Cetaceum (Mammalian Dive Reflex)",
        region: "Internal",
        position: [0.02, 0.14, 0.58],
        cameraOffset: [1.5, 0.6, 1.1],
        summary:
          "Large endothermic 4-chambered heart that slows sharply during deep dives (diving bradycardia) to conserve brain oxygen.",
        physiologicalFunction:
          "Shunts oxygenated blood preferentially to the massive brain and heart while peripheral muscles draw on myoglobin stores.",
        examNotes:
          "Compare the Dolphin's 4-chambered double-circuit heart with the Shark's 2-chambered single-circuit gill heart in Compare Studio!",
      },
      {
        id: "dl-lungs",
        meshId: "digestive_tract",
        name: "Collapsible Lungs & Multi-Chambered Stomach",
        scientificTerm: "Pulmones & Gaster Cetacea",
        region: "Internal",
        position: [0.2, 0.24, 0.25],
        cameraOffset: [1.6, 0.7, 0.9],
        summary:
          "Cartilage-reinforced bronchioles and collapsible alveoli that prevent nitrogen decompression sickness ('the bends') on deep dives.",
        physiologicalFunction:
          "Exchanges 80–90% of lung air per breath (vs. ~15% in humans) and digests whole fish via a 3-compartment stomach.",
        examNotes:
          "Dolphins are air-breathing mammals with lungs—never gills!",
      },
      {
        id: "dl-brain",
        meshId: "ventral_nerve_cord",
        name: "Encephalized Neocortex & Spine",
        scientificTerm: "Neocortex Gyrencephalicus",
        region: "Internal",
        position: [0, 0.42, 1.1],
        cameraOffset: [1.5, 0.7, 1.2],
        summary:
          "One of the highest brain-to-body encephalization quotients in Animalia, featuring deeply folded acoustic & social cortices.",
        physiologicalFunction:
          "Supports self-recognition, tool use, vocal mimicry, and unihemispheric slow-wave sleep.",
        examNotes:
          "Dolphin neocortex surface area exceeds that of humans via dense gyrification, specialized for 3D sonar processing.",
      },
    ],
  },
  {
    id: "macrobrachium-rosenbergii",
    commonName: "Giant Freshwater Prawn",
    scientificName: "Macrobrachium rosenbergii",
    category: "Invertebrates",
    accentColor: "#0d9488",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Malacostraca (Crustacea)",
      order: "Decapoda",
      family: "Palaemonidae",
      genus: "Macrobrachium",
      species: "M. rosenbergii",
    },
    metamorphosis: "Crustacean Larval Cycle",
    symmetry: "Bilateral",
    mouthparts: "Mandibles, Maxillae & 3 Pairs of Maxillipeds",
    wingType: "Apterous (Aquatic Decapod Swimmerets & Tail Fan)",
    respiratorySystem: "Feathery Thoracic Gills beneath Branchiostegite Carapace",
    circulatorySystem: "Open — Dorsal Pericardial Heart & Blue Hemocyanin",
    skeletonType: "Calcified Chitinous Crustacean Exoskeleton (Carapace)",
    averageLengthMm: "250–320 mm",
    habitat: "South & Southeast Asian freshwater rivers & brackish tidal estuaries (Galda Chingri)",
    ecologicalRole:
      "Omnivorous benthic macro-crustacean (locally iconic 'Galda Chingri') linking estuarine larval nurseries with freshwater river ecosystems.",
    diagnosticTraits: [
      "TWO pairs of antennae (antennules + sweeping long antennae) — diagnostic Crustacean vs. Insect (1 pair) & Arachnid (0)!",
      "Decapod body plan: 5 pairs of thoracic walking legs (10 legs) with greatly enlarged bright-blue 2nd chelipeds",
      "Fused cephalothorax shielded by a calcified carapace extending forward into a serrated rostrum",
      "Segmented muscular abdomen (pleon) carrying swimming pleopods and a rapid-escape uropod/telson tail fan",
    ],
    lifeCycle: [
      {
        stage: "Berried Eggs on Pleopods",
        duration: "18–21 days",
        description:
          "Females migrate toward brackish estuaries carrying 30,000–80,000 aerated golden eggs beneath abdominal swimmerets.",
      },
      {
        stage: "Brackish Zoea Larvae (11 Stages)",
        duration: "25–35 days",
        description:
          "Planktonic zoea larvae require saline estuarine water and molt 11 times before metamorphosing into post-larvae.",
      },
      {
        stage: "Freshwater Adult Decapod",
        duration: "2–4 years",
        description:
          "Post-larvae migrate upriver into freshwater habitats; dominant 'blue-claw' males defend territories.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.1, 2.3, 3.6], target: [0, 0.15, 0] },
      head: { position: [1.7, 1.1, 3.0], target: [0, 0.22, 1.15] },
      thorax: { position: [2.5, 1.4, 1.1], target: [0, 0.22, 0.35] },
      abdomen: { position: [2.5, 1.4, -2.0], target: [0, 0.18, -1.0] },
      dorsal: { position: [0.05, 5.7, 0.15], target: [0, 0.15, 0] },
      ventral: { position: [0.2, -3.7, 1.3], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "pr-rostrum",
        meshId: "rostrum_eyes",
        name: "Serrated Rostrum & Stalked Eyes",
        scientificTerm: "Rostrum & Oculi Pedunculati",
        region: "Head",
        position: [0, 0.34, 1.38],
        cameraOffset: [1.4, 0.7, 1.4],
        summary:
          "Upward-curved toothed frontal spine flanked by movable 360° stalked compound eyes.",
        physiologicalFunction:
          "Protects the delicate eye stalks and provides hydrodynamic pitch stability while swimming.",
        examNotes:
          "Stalked compound eyes (ommatidia) allow prawns to scan predators in turbid river water without turning their body.",
      },
      {
        id: "pr-antennae",
        meshId: "antennae",
        name: "Two Pairs of Antennae (Biramous)",
        scientificTerm: "Antennulae & Antennae Secundae",
        region: "Head",
        position: [0.45, 0.24, 1.65],
        cameraOffset: [1.6, 0.8, 1.6],
        summary:
          "Short sensory antennules paired with extraordinarily long whip-like second antennae exceeding body length.",
        physiologicalFunction:
          "Detects dissolved amino acids (chemoreception), balance (statocysts at base), and hydrodynamic predator wakes.",
        examNotes:
          "Exam gold: Crustacea = 2 pairs of antennae; Insecta = 1 pair; Arachnida = 0 pairs!",
      },
      {
        id: "pr-chelipeds",
        meshId: "chelipeds",
        name: "Elongated Blue Chelipeds (Pincers)",
        scientificTerm: "Chelipedes (2nd Pereiopods)",
        region: "Thorax",
        position: [0.75, 0.02, 1.6],
        cameraOffset: [1.8, 0.8, 1.6],
        summary:
          "Hypertrophied, spine-studded cobalt-blue second walking legs ending in grasping pincers (chelae).",
        physiologicalFunction:
          "Used by dominant males to capture benthic prey, defend shelter, and signal dominance during courtship.",
        examNotes:
          "Decapoda literally means 'ten-footed' (5 pairs of thoracic pereiopods, with the anterior pairs modified into chelipeds).",
      },
      {
        id: "pr-carapace",
        meshId: "carapace",
        name: "Calcified Cephalothorax Carapace",
        scientificTerm: "Carapax & Branchiostegites",
        region: "Thorax",
        position: [0, 0.32, 0.45],
        cameraOffset: [1.8, 0.8, 1.2],
        summary:
          "Calcium-carbonate hardened chitin shield fusing head and thorax while enclosing the lateral gill chambers.",
        physiologicalFunction:
          "Shields the heart, gills, and hepatopancreas; periodically shed during ecdysis to permit somatic growth.",
        examNotes:
          "Crustaceans reinforce chitin with CaCO₃ salts—making their cuticle heavier and harder than terrestrial insect chitin.",
      },
      {
        id: "pr-pleon",
        meshId: "abdomen",
        name: "Segmented Pleon & Tail Fan",
        scientificTerm: "Pleon, Pleopodes & Uropodes",
        region: "Abdomen",
        position: [0, 0.22, -1.05],
        cameraOffset: [1.8, 0.8, -1.2],
        summary:
          "Six articulated muscular abdominal somites bearing rhythmic swimming pleopods and a broad uropod-telson tail fan.",
        physiologicalFunction:
          "Giant motor axons trigger an explosive 'caridoid escape reaction' tail-flip shooting the prawn backward from danger.",
        examNotes:
          "Notice biramous (two-branched) appendages—a foundational anatomical feature of Subphylum Crustacea.",
      },
      {
        id: "pr-heart",
        meshId: "dorsal_vessel",
        name: "Pericardial Heart & Branchial Gills",
        scientificTerm: "Cor Pericardiale & Branchiae",
        region: "Internal",
        position: [0, 0.3, 0.3],
        cameraOffset: [1.5, 0.7, 1.0],
        summary:
          "Dorsal ostiate heart pumping blue copper-based hemocyanin across feathery phyllobranchiate gills hidden under the carapace.",
        physiologicalFunction:
          "Scaphognathite 'gill bailers' continuously pump oxygenated river water forward across gill filaments.",
        examNotes:
          "Like the Octopus and Scorpion, Prawns use copper-based HEMOCYANIN (blue when oxygenated) rather than red hemoglobin.",
      },
      {
        id: "pr-gut",
        meshId: "digestive_tract",
        name: "Hepatopancreas & Cardiac Stomach",
        scientificTerm: "Hepatopancreas & Gastric Mill",
        region: "Internal",
        position: [0, 0.18, 0.55],
        cameraOffset: [1.5, 0.6, 1.0],
        summary:
          "Chitin-toothed gastric mill stomach paired with a large greenish-gold hepatopancreas (midgut digestive gland).",
        physiologicalFunction:
          "Grinds hard detritus internally and stores lipids/glycogen needed to fuel upcoming molting cycles.",
        examNotes:
          "Crustaceans excrete ammonia mainly across their gills and via specialized antennal 'green glands' at the base of the antennae.",
      },
    ],
  },
  {
    id: "hydra-vulgaris",
    commonName: "Freshwater Hydra",
    scientificName: "Hydra vulgaris",
    category: "Invertebrates",
    accentColor: "#10b981",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Cnidaria",
      class: "Hydrozoa",
      order: "Anthoathecata",
      family: "Hydridae",
      genus: "Hydra",
      species: "H. vulgaris",
    },
    metamorphosis: "Planula-Medusa Cycle",
    symmetry: "Radial",
    mouthparts: "Hypostome Mouth & Stinging Nematocyst Tentacles",
    wingType: "Apterous (Sessile / Somersaulting Freshwater Polyp)",
    respiratorySystem: "Direct Cutaneous Diffusion across Diploblastic Layers",
    circulatorySystem: "Gastrovascular Cavity (Coelenteron) Water-Nutrient Streaming",
    skeletonType: "Hydrostatic Gastrovascular Fluid & Mesoglea Lamina",
    averageLengthMm: "10–30 mm",
    habitat: "Clean, oxygenated freshwater ponds, slow streams & submerged aquatic plants",
    ecologicalRole:
      "Classic freshwater Cnidarian polyp model for biological immortality, asexual budding, and stem-cell regeneration.",
    diagnosticTraits: [
      "Diploblastic tissue-grade body wall: outer Epidermis (ectoderm) + acellular Mesoglea + inner Gastrodermis (endoderm)",
      "6–8 hollow undulating tentacles packed with cnidocyte batteries firing barbed nematocysts in <700 ns",
      "Asexual reproduction via lateral budding polyps + extraordinary morphallaxis regeneration from tiny fragments",
      "Diffuse multipolar nerve net without a centralized brain—enabling looping and somersaulting locomotion",
    ],
    lifeCycle: [
      {
        stage: "Asexual Lateral Budding",
        duration: "3–5 days (favorable season)",
        description:
          "Interstitial stem cells proliferate into a miniature daughter polyp on the lower body column before detaching.",
      },
      {
        stage: "Sexual Gonads & Encysted Embryo",
        duration: "Autumn / stress period",
        description:
          "Temporary conical testes (upper column) and spherical ovaries (lower column) form resistant chitin-coated embryos.",
      },
      {
        stage: "Biologically Immortal Adult Polyp",
        duration: "Indefinite stem-cell renewal",
        description:
          "Continuous FoxO-driven stem-cell turnover replaces every body cell roughly every 20 days without senescence.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.2, 2.2, 3.4], target: [0, 0.45, 0] },
      head: { position: [1.5, 1.85, 2.1], target: [0, 1.35, 0] },
      thorax: { position: [2.1, 1.0, 2.0], target: [0, 0.55, 0] },
      abdomen: { position: [2.1, 0.4, 2.0], target: [0, -0.35, 0] },
      dorsal: { position: [0.05, 5.2, 0.1], target: [0, 0.45, 0] },
      ventral: { position: [0.2, -3.0, 1.6], target: [0, 0.2, 0] },
    },
    parts: [
      {
        id: "hy-hypostome",
        meshId: "hypostome",
        name: "Hypostome & Oral Cone",
        scientificTerm: "Hypostoma (Os)",
        region: "Head",
        position: [0, 1.38, 0],
        cameraOffset: [1.3, 0.7, 1.3],
        summary:
          "Conical apical elevation bearing a single extensible mouth opening that serves as both mouth and anus.",
        physiologicalFunction:
          "Swallows paralyzed Daphnia crustaceans whole into the gastrovascular cavity and expels undigested chitin husks.",
        examNotes:
          "The hypostome acts as Hydra's embryonic 'head organizer' (Wnt signaling center) directing body polarity during regeneration!",
      },
      {
        id: "hy-tentacles",
        meshId: "tentacles",
        name: "Hollow Tentacles & Nematocyst Batteries",
        scientificTerm: "Tentacula & Cnidocyta (Nematocystae)",
        region: "Head",
        position: [0.95, 1.55, 0.38],
        cameraOffset: [1.6, 0.9, 1.5],
        summary:
          "Six to eight muscular hollow filaments studded with raised wart-like batteries of stinging cnidocyte cells.",
        physiologicalFunction:
          "Mechanical & chemical contact triggers the cnidocil hair, firing venom-injecting penetrants (stenoteles) and entangling volvents.",
        examNotes:
          "HSC Biology staple: Hydra possesses 4 nematocyst types—Stenotele (penetrant), Volvent, Stereoline glutinant, and Streptoline glutinant!",
      },
      {
        id: "hy-column",
        meshId: "torso",
        name: "Diploblastic Body Column",
        scientificTerm: "Epidermis, Mesogloea & Gastrodermis",
        region: "Thorax",
        position: [0, 0.42, 0.26],
        cameraOffset: [1.8, 0.6, 1.6],
        summary:
          "Flexible tubular trunk composed of outer epitheliomuscular ectoderm, jelly-like mesoglea, and inner nutritive endoderm.",
        physiologicalFunction:
          "Longitudinal ectodermal myofibrils shorten the body while circular endodermal fibers elongate it against fluid pressure.",
        examNotes:
          "Hydra lacks a true mesoderm (diploblastic) and lacks a coelom (acoelomate)—its central cavity is the Coelenteron.",
      },
      {
        id: "hy-bud",
        meshId: "bud",
        name: "Asexual Daughter Bud",
        scientificTerm: "Gemma (Asexual Budding)",
        region: "Abdomen",
        position: [0.46, -0.05, 0.28],
        cameraOffset: [1.5, 0.5, 1.5],
        summary:
          "Developing miniature clonal Hydra sprouting laterally from the budding zone with its own crown of tiny tentacles.",
        physiologicalFunction:
          "Enables rapid population expansion during warm, food-rich seasons without requiring a mate.",
        examNotes:
          "Budding in Hydra is driven by totipotent interstitial cells (I-cells) concentrated in the mid-lower column.",
      },
      {
        id: "hy-basal",
        meshId: "basal_disc",
        name: "Pedal (Basal) Disc",
        scientificTerm: "Discus Basalis",
        region: "Abdomen",
        position: [0, -0.78, 0],
        cameraOffset: [1.6, 0.4, 1.6],
        summary:
          "Flared glandular attachment foot secreting sticky mucopolysaccharide glue—or tiny gas bubbles for inverted water-surface floating.",
        physiologicalFunction:
          "Anchors Hydra to pondweeds and detaches transiently during looping, somersaulting, and gliding locomotion.",
        examNotes:
          "Hydra can glide slowly on its basal disc via amoeboid pseudopodia of glandular cells or flip end-over-end using tentacles!",
      },
      {
        id: "hy-coelenteron",
        meshId: "digestive_tract",
        name: "Coelenteron (Gastrovascular Cavity)",
        scientificTerm: "Coelenteron & Gastrodermis",
        region: "Internal",
        position: [0, 0.48, 0],
        cameraOffset: [1.5, 0.6, 1.4],
        summary:
          "Continuous central digestive and hydrostatic chamber extending all the way into the hollow cores of the tentacles.",
        physiologicalFunction:
          "Combines extracellular enzyme digestion (gland cells) with intracellular phagocytosis (nutritive-muscular flagellated cells).",
        examNotes:
          "Coelenteron performs BOTH digestion and fluid transport—which is why Cnidaria was historically named Coelenterata!",
      },
      {
        id: "hy-nervenet",
        meshId: "ventral_nerve_cord",
        name: "Diffuse Nerve Net & Mesoglea",
        scientificTerm: "Rete Nervosum & Mesogloea",
        region: "Internal",
        position: [-0.14, 0.72, 0.14],
        cameraOffset: [1.5, 0.6, 1.4],
        summary:
          "Interconnected non-polarized mesh of sensory and multipolar ganglion neurons lying along both faces of the mesoglea.",
        physiologicalFunction:
          "Conducts bidirectional impulses radially across the polyp to coordinate tentacle feeding and whole-body defensive contraction.",
        examNotes:
          "Hydra represents the earliest evolutionary appearance of true neurons and chemical synapses in Kingdom Animalia.",
      },
    ],
  },
  {
    id: "labeo-rohita",
    commonName: "Rui Fish (Rohu Carp)",
    scientificName: "Labeo rohita",
    category: "Vertebrates",
    accentColor: "#0f766e",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Actinopterygii",
      order: "Cypriniformes",
      family: "Cyprinidae",
      genus: "Labeo",
      species: "L. rohita",
    },
    metamorphosis: "Ametabolous / Direct",
    symmetry: "Bilateral",
    mouthparts: "Sub-Terminal Fringed Mouth & Short Maxillary Barbels",
    wingType: "7 Rayed Fins & Deeply Forked Homocercal Tail",
    respiratorySystem: "4 Pairs of Crimson Holobranch Gills under Bony Operculum",
    circulatorySystem: "Closed — 2-Chambered Venous Heart (Single Gill Circuit)",
    skeletonType: "Ossified Teleost Endoskeleton & Overlapping Cycloid Scales",
    averageLengthMm: "450–1,000 mm",
    habitat: "South Asian freshwater rivers (Padma, Meghna, Jamuna, Halda) & floodplain wetlands",
    ecologicalRole:
      "Flagship South Asian column-feeding herbivorous carp (রুই মাছ) and classic university & HSC vertebrate anatomy model.",
    diagnosticTraits: [
      "Overlapping silver-rimmed Cycloid scales with concentric growth circuli and a complete curved Lateral Line",
      "Two-chambered Venous Heart (Sinus Venosus → Atrium → Ventricle → Bulbus Arteriosus) pumping ONLY deoxygenated blood to gills",
      "Twin-chambered silvery-white Swim Bladder (পটকা) connected to the esophagus via a Pneumatic Duct (Physostomous)",
      "Four pairs of comb-like crimson Holobranch gills protected beneath a bony Operculum (countercurrent gas exchange)",
    ],
    lifeCycle: [
      {
        stage: "Monsoon Riverine Spawning (Eggs)",
        duration: "15–18 hours hatching (Halda / Padma rivers)",
        description:
          "Adults migrate into flooded, turbulent oxygenated rivers during June–July monsoons to release semi-buoyant eggs.",
      },
      {
        stage: "Yolk-Sac Fry & Fingerling (পোনা)",
        duration: "1–6 months",
        description:
          "Absorbs yolk sac within 72 hours, inflates its twin-chambered swim bladder, and feeds on zooplankton and phytoplankton.",
      },
      {
        stage: "Adult Column-Feeding Teleost",
        duration: "6–10+ years",
        description:
          "Attains sexual maturity at 2 years, feeding on submerged algae, detritus, and aquatic plants in mid-water columns.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.9, 1.9, 3.4], target: [0, 0.15, 0] },
      head: { position: [1.6, 0.85, 2.6], target: [0, 0.14, 1.25] },
      thorax: { position: [2.4, 0.9, 0.9], target: [0, 0.14, 0.35] },
      abdomen: { position: [2.5, 0.95, -2.0], target: [0, 0.1, -1.1] },
      dorsal: { position: [0.05, 5.5, 0.1], target: [0, 0.12, 0] },
      ventral: { position: [0.2, -3.6, 1.2], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "ru-operculum",
        meshId: "operculum",
        name: "Bony Operculum & Barbels",
        scientificTerm: "Operculum & Cirri Maxillares",
        region: "Head",
        position: [0.26, 0.12, 1.12],
        cameraOffset: [1.4, 0.6, 1.3],
        summary:
          "Articulated bony gill cover shielding the 4 pairs of crimson gill arches, paired with a fringed sub-terminal mouth and short maxillary barbels.",
        physiologicalFunction:
          "Coordinates buccal-opercular pumping so oxygenated water flows continuously over the gills even while hovering stationary.",
        examNotes:
          "Contrast Rui/Teleost bony Operculum (1 gill opening per side) vs. Shark naked 5 pharyngeal gill slits!",
      },
      {
        id: "ru-scales",
        meshId: "torso",
        name: "Cycloid Scales & Lateral Line",
        scientificTerm: "Squamae Cycloideae & Linea Lateralis",
        region: "Thorax",
        position: [0.32, 0.18, 0.15],
        cameraOffset: [1.8, 0.7, 1.2],
        summary:
          "Thin, rounded dermal calcareous scales marked with concentric circuli and radii, bisected by a 40–44 scale lateral line.",
        physiologicalFunction:
          "Mucus-coated cycloid scales slash hydrodynamic drag while lateral-line neuromasts detect water vibrations and predators.",
        examNotes:
          "Counting annual growth rings (annuli) on a Rui fish cycloid scale reveals its exact age in years!",
      },
      {
        id: "ru-dorsal",
        meshId: "dorsal_fin",
        name: "Rayed Dorsal & Paired Fins",
        scientificTerm: "Pinna Dorsalis, Pectorales & Pelvicae",
        region: "Thorax",
        position: [0, 0.76, 0.02],
        cameraOffset: [1.8, 0.8, 1.1],
        summary:
          "Soft-rayed dorsal keel (15–16 rays), paired pectoral and pelvic steering fins, and ventral anal stabilizer.",
        physiologicalFunction:
          "Maintains vertical upright roll stability and executes crisp turning, braking, and hovering maneuvers.",
        examNotes:
          "Rui belongs to Actinopterygii ('ray-finned fishes')—flexible lepidotrichia fin rays support all 7 fins.",
      },
      {
        id: "ru-caudal",
        meshId: "caudal_fin",
        name: "Deeply Forked Homocercal Tail",
        scientificTerm: "Pinna Caudalis Homocerca",
        region: "Abdomen",
        position: [0, 0.12, -2.05],
        cameraOffset: [1.9, 0.7, -1.5],
        summary:
          "Symmetrical upper and lower deeply forked caudal lobes propelled by W-shaped segmental myotome muscles.",
        physiologicalFunction:
          "Generates primary forward thrust during river upstream migration and rapid predator evasion.",
        examNotes:
          "Rui has a symmetrical HOMOCERCAL tail (contrast with the Great White Shark's asymmetrical HETEROCERCAL tail!).",
      },
      {
        id: "ru-heart",
        meshId: "dorsal_vessel",
        name: "2-Chambered Venous Heart & 4 Gill Arches",
        scientificTerm: "Cor Venosum & Branchiae (4 Pairs)",
        region: "Internal",
        position: [0, -0.05, 0.92],
        cameraOffset: [1.4, 0.5, 1.2],
        summary:
          "Muscular venous heart (Sinus Venosus → Atrium → Ventricle → Bulbus Arteriosus) pumping deoxygenated blood via ventral aorta into 4 paired crimson gills.",
        physiologicalFunction:
          "Only deoxygenated blood passes through the Rui heart; countercurrent gill flow oxygenates it before entering the dorsal aorta.",
        examNotes:
          "Classic HSC question: Why is the Rui fish heart called a 'Venous Heart'? Because it receives and pumps ONLY CO₂-rich deoxygenated blood!",
      },
      {
        id: "ru-bladder",
        meshId: "digestive_tract",
        name: "Twin-Chambered Swim Bladder (পটকা) & Liver",
        scientificTerm: "Vesica Natatoria (Physostomous) & Hepar",
        region: "Internal",
        position: [0, 0.2, -0.04],
        cameraOffset: [1.6, 0.6, 1.0],
        summary:
          "Pearlescent two-chambered hydrostatic air bladder with pneumatic duct and red gas gland (Rete Mirabile), above a bilobed liver, emerald gallbladder, and long coiled gut.",
        physiologicalFunction:
          "Regulates neutral buoyancy effortlessly at any depth via O₂/N₂ secretion and amplifies sound via Weberian ossicles to the inner ear!",
        examNotes:
          "Rui's swim bladder has TWO chambers (anterior + posterior) linked to the esophagus by a pneumatic duct (physostomous) and acts as a hydrophone!",
      },
      {
        id: "ru-spine",
        meshId: "ventral_nerve_cord",
        name: "Ossified Spine, Pleural Ribs & Tripartite Brain",
        scientificTerm: "Columna Vertebralis & Encephalon",
        region: "Internal",
        position: [0, 0.28, -0.4],
        cameraOffset: [1.7, 0.7, 0.8],
        summary:
          "Amphicoelous bony vertebrae with dorsal neural spines, ventral pleural ribs protecting viscera, and large optic-lobed teleost brain.",
        physiologicalFunction:
          "Anchors W-shaped swimming myotomes while enclosing the dorsal hollow spinal cord.",
        examNotes:
          "Paired dorsal ribbon kidneys sit directly beneath the vertebral column, excreting ammonia across gills and dilute urine.",
      },
    ],
  },
];
