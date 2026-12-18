import { ZoologySpecimen } from "./types";

export const INSECTS_DATA: ZoologySpecimen[] = [
  {
    id: "apis-mellifera",
    commonName: "Western Honey Bee",
    scientificName: "Apis mellifera",
    category: "Insects",
    accentColor: "#f59e0b",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Hymenoptera",
      family: "Apidae",
      genus: "Apis",
      species: "A. mellifera",
    },
    metamorphosis: "Holometabolous",
    symmetry: "Bilateral",
    mouthparts: "Chewing-Lapping",
    wingType: "Membranous (Coupled by Hamuli)",
    respiratorySystem: "Tracheal System & Air Sacs",
    circulatorySystem: "Open (Dorsal Vessel & Hemocoel)",
    skeletonType: "Pubescent Chitinous Exoskeleton",
    averageLengthMm: "12–15 mm (worker)",
    habitat: "Temperate & tropical meadows, orchards, and eusocial hives",
    ecologicalRole:
      "Keystone eusocial pollinator supporting angiosperm reproduction and global agricultural ecosystems.",
    diagnosticTraits: [
      "Geniculate (elbowed) antennae specialized for pheromone & waggle-dance communication",
      "Forewings and hindwings coupled in flight by microscopic hooks (hamuli)",
      "Hind tibia modified into a concave pollen basket (corbicula) bordered by stiff setae",
      "Modified ovipositor forming a barbed defensive stinger in sterile female workers",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "3 days",
        description:
          "Queen deposits a single pearly-white elongated egg upright at the base of a hexagonal wax brood cell.",
      },
      {
        stage: "Larva",
        duration: "6 days",
        description:
          "Legless grub fed royal jelly initially and then worker jelly/beebread across 5 rapid instars.",
      },
      {
        stage: "Pupa",
        duration: "12 days",
        description:
          "Wax-capped cell where complete histolysis and histogenesis remodel the larva into an adult.",
      },
      {
        stage: "Adult (Imago)",
        duration: "5–6 weeks (summer worker)",
        description:
          "Emerges sclerotized, advancing through age-based polyethism from nurse bee to floral forager.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.3, 2.2, 3.5], target: [0, 0.05, 0] },
      head: { position: [1.2, 0.85, 2.6], target: [0, 0.15, 1.32] },
      thorax: { position: [1.9, 1.35, 1.2], target: [0, 0.2, 0.15] },
      abdomen: { position: [2.2, 1.2, -2.5], target: [0, -0.02, -1.2] },
      dorsal: { position: [0.05, 4.6, 0.1], target: [0, 0, -0.1] },
      ventral: { position: [0.2, -3.8, 1.5], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "bee-head-capsule",
        meshId: "head_capsule",
        name: "Head Capsule",
        scientificTerm: "Cranium (Hypognathous)",
        region: "Head",
        position: [0, 0.16, 1.32],
        cameraOffset: [1.1, 0.65, 1.1],
        summary:
          "Heart-shaped, heavily sclerotized anterior tagma housing the brain, sensory organs, and mouthpart musculature.",
        physiologicalFunction:
          "Provides rigid tentorial attachment for mandibular adductor muscles and houses the supraesophageal and subesophageal ganglia.",
        examNotes:
          "Honey bees exhibit a hypognathous head orientation—mouthparts point ventrally for foraging inside floral corollas.",
      },
      {
        id: "bee-compound-eyes",
        meshId: "compound_eyes",
        name: "Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.34, 0.22, 1.34],
        cameraOffset: [0.95, 0.5, 0.9],
        summary:
          "Large lateral kidney-shaped eyes composed of ~5,000–6,900 hexagonal ommatidia per eye.",
        physiologicalFunction:
          "Detects polarized skylight for sun-compass navigation, rapid motion (~200 Hz flicker fusion), and UV-blue-green color vision.",
        examNotes:
          "Bees are blind to red light but see ultraviolet nectar guides invisible to humans.",
      },
      {
        id: "bee-ocelli",
        meshId: "ocelli",
        name: "Dorsal Ocelli",
        scientificTerm: "Ocelli (Simple Eyes)",
        region: "Head",
        position: [0, 0.46, 1.36],
        cameraOffset: [0.7, 0.75, 0.9],
        summary:
          "Three simple photoreceptive lenses arranged in a triangle on the vertex of the head.",
        physiologicalFunction:
          "Rapidly measures ambient light intensity and horizon pitch/roll to stabilize flight attitude.",
        examNotes:
          "Distinguish dorsal ocelli (3 simple eyes in adults) from stemmata (lateral simple eyes of holometabolous larvae).",
      },
      {
        id: "bee-antennae",
        meshId: "antennae",
        name: "Geniculate Antennae",
        scientificTerm: "Antennae (Scape, Pedicel, Flagellum)",
        region: "Head",
        position: [0.28, 0.34, 1.72],
        cameraOffset: [1.05, 0.55, 1.0],
        summary:
          "Elbowed 12-segmented (female) sensory appendages packed with olfactory pore plates and mechanoreceptors.",
        physiologicalFunction:
          "Detects floral volatiles, hive pheromones, airspeed via Johnston's organ in the pedicel, and waggle-dance vibrations.",
        examNotes:
          "Workers/queens have 12 antennal segments; male drones have 13. Basal scape → pedicel → segmented flagellum.",
      },
      {
        id: "bee-mouthparts",
        meshId: "mouthparts",
        name: "Chewing-Lapping Proboscis",
        scientificTerm: "Glossa, Galeae & Mandibulae",
        region: "Head",
        position: [0, -0.22, 1.56],
        cameraOffset: [1.0, 0.2, 1.1],
        summary:
          "Dual-purpose feeding apparatus combining spoon-shaped mandibles with a hairy, retractable nectar-lapping tongue.",
        physiologicalFunction:
          "Mandibles mold beeswax and groom nestmates; elongated glossa and maxillary galeae draw liquid nectar by capillary action.",
        examNotes:
          "Classic Hymenoptera adaptation bridging ancestral chewing mandibles with specialized liquid nectar feeding.",
      },
      {
        id: "bee-thorax",
        meshId: "thorax",
        name: "Mesosoma (Thorax)",
        scientificTerm: "Pro-, Meso-, Metathorax + Propodeum",
        region: "Thorax",
        position: [0, 0.24, 0.2],
        cameraOffset: [1.5, 0.9, 1.1],
        summary:
          "Fuzzy, muscular locomotory center packed with asynchronous indirect flight muscles.",
        physiologicalFunction:
          "Dorsoventral and dorsal longitudinal muscles deform the thoracic box to beat wings at ~230 Hz.",
        examNotes:
          "In Apocrita (bees, wasps, ants), the 1st true abdominal segment (propodeum) fuses with the thorax to form the mesosoma.",
      },
      {
        id: "bee-wings",
        meshId: "wings",
        name: "Membranous Wings & Hamuli",
        scientificTerm: "Alae Membranaceae",
        region: "Thorax",
        position: [1.1, 0.54, 0.05],
        cameraOffset: [1.5, 1.2, 1.2],
        summary:
          "Two pairs of thin, clear chitinous wings reinforced by hollow tubular veins and linked by hooks.",
        physiologicalFunction:
          "Generates high-lift figure-eight wingstrokes; microscopic hamuli on the hindwing lock onto the forewing.",
        examNotes:
          "Order name Hymenoptera ('membrane-wing') refers to these coupled, translucent membranous wings.",
      },
      {
        id: "bee-legs",
        meshId: "legs",
        name: "Pollen-Collecting Legs",
        scientificTerm: "Pedes & Corbicula",
        region: "Thorax",
        position: [0.68, -0.5, -0.1],
        cameraOffset: [1.4, 0.3, 1.1],
        summary:
          "Six jointed legs featuring an antennal cleaner on forelegs and concave pollen baskets (corbiculae) on hind tibiae.",
        physiologicalFunction:
          "Electrostatic body setae trap pollen, which is combed and packed into glistening golden pellets on the hind tibiae.",
        examNotes:
          "All insect legs share 6 primary segments: coxa, trochanter, femur, tibia, tarsus, and pretarsus.",
      },
      {
        id: "bee-abdomen",
        meshId: "abdomen",
        name: "Metasoma (Gaster)",
        scientificTerm: "Gaster (Tergites & Sternites)",
        region: "Abdomen",
        position: [0, 0.02, -1.15],
        cameraOffset: [1.6, 0.9, -1.2],
        summary:
          "Aposematically banded posterior tagma housing viscera, wax glands, honey stomach, and Nasonov scent gland.",
        physiologicalFunction:
          "Telescoping dorsal tergites and ventral sternites expand during respiration and nectar storage.",
        examNotes:
          "Amber-and-black banding is classic Müllerian mimicry warning predators of the venomous sting.",
      },
      {
        id: "bee-spiracles",
        meshId: "spiracles",
        name: "Abdominal Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.48, -0.04, -1.05],
        cameraOffset: [1.2, 0.4, -0.6],
        summary:
          "Paired lateral valved pores along the pleura feeding oxygen straight into the tracheal network.",
        physiologicalFunction:
          "Regulates O₂ intake and CO₂ release directly to tissues while conserving water via muscular valves.",
        examNotes:
          "Insects do NOT use hemolymph for oxygen transport; gas exchange occurs directly via tracheae and tracheoles.",
      },
      {
        id: "bee-stinger",
        meshId: "terminal_structure",
        name: "Barbed Stinger",
        scientificTerm: "Aculeus (Modified Ovipositor)",
        region: "Abdomen",
        position: [0, -0.06, -2.08],
        cameraOffset: [1.1, 0.5, -1.1],
        summary:
          "Retractable, backward-barbed venom delivery apparatus at the abdominal apex.",
        physiologicalFunction:
          "Injects melittin-rich venom into mammalian predators; barbs anchor in skin causing autotomy while venom sacs keep pumping.",
        examNotes:
          "Only females possess stingers because the aculeus is a modified ovipositor; male drones cannot sting.",
      },
      {
        id: "bee-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel (Heart)",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.24, -0.75],
        cameraOffset: [1.5, 0.9, -0.7],
        summary:
          "Muscular dorsal tube running through the pericardial sinus in an open circulatory system.",
        physiologicalFunction:
          "Draws hemolymph through lateral ostia and pumps it forward through the aorta into the head hemocoel.",
        examNotes:
          "Use X-Ray mode to inspect internal anatomy. Insect hemolymph transports nutrients, hormones, and hemocytes.",
      },
      {
        id: "bee-digestive-tract",
        meshId: "digestive_tract",
        name: "Alimentary Canal & Crop",
        scientificTerm: "Stomodeum, Mesenteron & Proctodeum",
        region: "Internal",
        position: [0, 0.0, -0.6],
        cameraOffset: [1.5, 0.6, -0.6],
        summary:
          "Three-part gut featuring an expandable honey stomach (crop) for nectar transport.",
        physiologicalFunction:
          "Crop stores nectar; proventricular valve filters pollen; midgut absorbs nutrients; Malpighian tubules excrete uric acid.",
        examNotes:
          "Foregut and hindgut are ectodermal (cuticle-lined); midgut is endodermal with a peritrophic membrane.",
      },
      {
        id: "bee-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.18, -0.45],
        cameraOffset: [1.5, 0.3, -0.5],
        summary:
          "Paired solid ventral nerve tracts linked by segmental ganglia from head to abdomen.",
        physiologicalFunction:
          "Coordinates local walking, respiratory, and stinging reflexes autonomously while receiving modulatory brain signals.",
        examNotes:
          "Solid, double, ventral nerve cord (Arthropoda) vs. hollow, single, dorsal nerve cord (Chordata).",
      },
    ],
  },

  {
    id: "locusta-migratoria",
    commonName: "Migratory Grasshopper",
    scientificName: "Locusta migratoria",
    category: "Insects",
    accentColor: "#65a30d",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Orthoptera",
      family: "Acrididae",
      genus: "Locusta",
      species: "L. migratoria",
    },
    metamorphosis: "Hemimetabolous",
    symmetry: "Bilateral",
    mouthparts: "Chewing (Mandibulate)",
    wingType: "Tegmina & Fan-Folded Hindwings",
    respiratorySystem: "Actively Pumped Tracheae & Air Sacs",
    circulatorySystem: "Open (Dorsal Heart & Ostia)",
    skeletonType: "Sclerotized Chitinous Exoskeleton",
    averageLengthMm: "35–55 mm",
    habitat: "Open grasslands, savannas, and cereal croplands",
    ecologicalRole:
      "Primary herbivorous grazer famous for serotonin-triggered density-dependent locust phase polyphenism.",
    diagnosticTraits: [
      "Massively hypertrophied saltatorial (jumping) hind femora with elastic semi-lunar springs",
      "Large saddle-shaped pronotum shielding the dorsal and lateral prothorax",
      "Narrow leathery forewings (tegmina) protecting fan-folded membranous hindwings",
      "Paired tympanal auditory organs on the first abdominal segment",
    ],
    lifeCycle: [
      {
        stage: "Egg Pod",
        duration: "10–20 days",
        description:
          "Female drills into moist soil with abdominal ovipositor valves to deposit 50–100 eggs in a frothy pod.",
      },
      {
        stage: "Nymph (Instars 1–5)",
        duration: "25–35 days",
        description:
          "Wingless hoppers resemble miniature adults and grow external wing pads across five successive molts.",
      },
      {
        stage: "Adult (Imago)",
        duration: "60–90 days",
        description:
          "Final molt yields full flight wings capable of transcontinental migratory swarming.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.0, 2.2, 3.9], target: [0, 0.05, -0.1] },
      head: { position: [1.4, 0.9, 2.9], target: [0, 0.22, 1.52] },
      thorax: { position: [2.2, 1.4, 1.3], target: [0, 0.22, 0.25] },
      abdomen: { position: [2.5, 1.2, -2.9], target: [0, -0.02, -1.4] },
      dorsal: { position: [0.05, 5.2, 0.05], target: [0, 0, -0.2] },
      ventral: { position: [0.2, -4.0, 1.5], target: [0, -0.1, -0.1] },
    },
    parts: [
      {
        id: "gh-head-capsule",
        meshId: "head_capsule",
        name: "Hypognathous Head",
        scientificTerm: "Cranium (Vertex, Frons, Gena)",
        region: "Head",
        position: [0, 0.22, 1.52],
        cameraOffset: [1.2, 0.7, 1.2],
        summary:
          "Vertically oriented, robust head capsule housing massive jaw adductor muscles.",
        physiologicalFunction:
          "Absorbs chewing forces needed to slice tough silica-rich monocot grass blades.",
        examNotes:
          "Classic laboratory dissection model for generalized insect cranial sutures.",
      },
      {
        id: "gh-compound-eyes",
        meshId: "compound_eyes",
        name: "Oval Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.32, 0.36, 1.56],
        cameraOffset: [1.0, 0.5, 0.9],
        summary:
          "Vertically elongated compound eyes positioned high on the head for 360° horizon surveillance.",
        physiologicalFunction:
          "Triggers millisecond escape jumps upon looming visual predator cues.",
        examNotes:
          "Dorsal eye position lets the grasshopper watch the sky while grazing near the soil.",
      },
      {
        id: "gh-antennae",
        meshId: "antennae",
        name: "Filiform Antennae",
        scientificTerm: "Antennae Filiformes",
        region: "Head",
        position: [0.22, 0.44, 1.98],
        cameraOffset: [1.2, 0.6, 1.1],
        summary:
          "Thread-like, multi-segmented antennae shorter than body length (diagnostic of Caelifera).",
        physiologicalFunction:
          "Samples host-plant volatiles and tactile density cues triggering locust gregarization.",
        examNotes:
          "Suborder Caelifera (grasshoppers) = short antennae; Ensifera (crickets/katydids) = long whip-like antennae.",
      },
      {
        id: "gh-mouthparts",
        meshId: "mouthparts",
        name: "Chewing Mandibles",
        scientificTerm: "Mandibulae, Maxillae & Labium",
        region: "Head",
        position: [0, -0.22, 1.62],
        cameraOffset: [1.1, 0.2, 1.1],
        summary:
          "Ancestral mandibulate mouthparts with heavily toothed, transverse-biting jaws.",
        physiologicalFunction:
          "Serrated mandibles shear plant fibers side-to-side while maxillary and labial palps taste food.",
        examNotes:
          "Mandibulate mouthparts are the ancestral groundplan from which all specialized insect mouthparts evolved.",
      },
      {
        id: "gh-pronotum",
        meshId: "thorax",
        name: "Saddle-Shaped Pronotum",
        scientificTerm: "Pronotum (Prothorax)",
        region: "Thorax",
        position: [0, 0.36, 0.62],
        cameraOffset: [1.5, 0.9, 1.2],
        summary:
          "Enlarged, hood-like dorsal sclerite of the prothorax extending posteriorly over the mesothorax.",
        physiologicalFunction:
          "Armors the neck and wing hinges with a raised dorsal median carina.",
        examNotes:
          "A prominent saddle-shaped pronotum is one of the fastest field keys for Order Orthoptera.",
      },
      {
        id: "gh-wings",
        meshId: "wings",
        name: "Tegmina & Fan Hindwings",
        scientificTerm: "Tegmina (Mesothoracic Wings)",
        region: "Thorax",
        position: [0.52, 0.42, -0.4],
        cameraOffset: [1.8, 1.1, 0.8],
        summary:
          "Narrow leathery forewings folded roof-like over broad membranous hindwings.",
        physiologicalFunction:
          "Tegmina shield delicate hindwings in dense grass; hindwings unfold like pleated fans during flight.",
        examNotes:
          "Orthoptera means 'straight-wing', referring to these narrow parallel-sided tegmina.",
      },
      {
        id: "gh-legs",
        meshId: "legs",
        name: "Saltatorial Hind Legs",
        scientificTerm: "Pedes Saltatorii",
        region: "Thorax",
        position: [0.85, 0.15, -0.55],
        cameraOffset: [1.8, 0.8, 0.8],
        summary:
          "Muscular metathoracic femora and double-spined tibiae built like biological catapults.",
        physiologicalFunction:
          "Stores elastic energy in cuticular semi-lunar processes, launching the insect 20× its body length.",
        examNotes:
          "Also used for stridulation—pegs on the inner femur scrape a tegminal vein to sing.",
      },
      {
        id: "gh-abdomen",
        meshId: "abdomen",
        name: "Segmented Abdomen",
        scientificTerm: "Abdomen (11 Metameres)",
        region: "Abdomen",
        position: [0, 0.02, -1.35],
        cameraOffset: [1.8, 0.9, -1.2],
        summary:
          "Elongated 11-segmented abdomen with overlapping tergites, sternites, and a 1st-segment tympanum.",
        physiologicalFunction:
          "Rhythmic dorsoventral pumping actively ventilates tracheal air sacs during migratory flight.",
        examNotes:
          "Acrididae grasshoppers bear their auditory tympanum (ear) on abdominal segment 1 above the hind coxa.",
      },
      {
        id: "gh-spiracles",
        meshId: "spiracles",
        name: "Pleural Spiracles",
        scientificTerm: "Spiracula (10 Pairs)",
        region: "Abdomen",
        position: [0.36, -0.02, -1.1],
        cameraOffset: [1.3, 0.4, -0.6],
        summary:
          "Ten pairs of lateral respiratory pores feeding longitudinal tracheal trunks.",
        physiologicalFunction:
          "Coordinated valve cycling drives unidirectional airflow through the tracheal system.",
        examNotes:
          "Demonstrates active abdominal ventilation rather than purely passive diffusion.",
      },
      {
        id: "gh-terminal",
        meshId: "terminal_structure",
        name: "Cerci & Ovipositor Valves",
        scientificTerm: "Cerci & Valvulae",
        region: "Abdomen",
        position: [0, -0.05, -2.52],
        cameraOffset: [1.2, 0.5, -1.2],
        summary:
          "Sensory cerci flanking stout curved digging valves at the abdominal tip.",
        physiologicalFunction:
          "Cerci sense rear air currents; ovipositor valves excavate subterranean burrows for egg pods.",
        examNotes:
          "Short digging ovipositors separate Acrididae from Tettigoniidae (katydids with sword-like ovipositors).",
      },
      {
        id: "gh-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Chambered Dorsal Heart",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.22, -0.9],
        cameraOffset: [1.6, 0.9, -0.6],
        summary:
          "Tubular contractile vessel suspended by alary muscles in the dorsal pericardial sinus.",
        physiologicalFunction:
          "Peristaltic waves propel hemolymph forward and generate hydrostatic pressure for molting.",
        examNotes:
          "Alary muscles expand the heart during diastole to draw hemolymph through one-way ostia.",
      },
      {
        id: "gh-digestive-tract",
        meshId: "digestive_tract",
        name: "Crop, Gizzard & Gastric Caeca",
        scientificTerm: "Ingluvies, Proventriculus & Caeca",
        region: "Internal",
        position: [0, 0.0, -0.65],
        cameraOffset: [1.6, 0.6, -0.5],
        summary:
          "Herbivorous alimentary canal with a chitin-toothed gizzard and six gastric caeca.",
        physiologicalFunction:
          "Grinds tough grass fragments mechanically and maximizes enzymatic absorption.",
        examNotes:
          "Gastric caeca mark the junction between ectodermal foregut and endodermal midgut.",
      },
      {
        id: "gh-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Ganglia Thoracica & Abdominalia",
        region: "Internal",
        position: [0, -0.16, -0.5],
        cameraOffset: [1.6, 0.3, -0.4],
        summary:
          "Double ventral ladder cord with 3 thoracic and 5 fused abdominal ganglia.",
        physiologicalFunction:
          "Giant escape interneurons fire the metathoracic jump motor program in under 20 ms.",
        examNotes:
          "Textbook neuroethology model for central pattern generators.",
      },
    ],
  },

  {
    id: "danaus-plexippus",
    commonName: "Monarch Butterfly",
    scientificName: "Danaus plexippus",
    category: "Insects",
    accentColor: "#f97316",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Lepidoptera",
      family: "Nymphalidae",
      genus: "Danaus",
      species: "D. plexippus",
    },
    metamorphosis: "Holometabolous",
    symmetry: "Bilateral",
    mouthparts: "Siphoning (Coiled Proboscis)",
    wingType: "Broad Scaled Wings (Lepidoptera)",
    respiratorySystem: "Tracheal System",
    circulatorySystem: "Open (Reversible Dorsal Heart)",
    skeletonType: "Lightweight Scaled Chitin Exoskeleton",
    averageLengthMm: "90–100 mm wingspan",
    habitat: "Milkweed prairies, meadows, and overwintering oyamel fir forests",
    ecologicalRole:
      "Iconic 4,800 km migratory pollinator and model organism for aposematism and cardenolide sequestration.",
    diagnosticTraits: [
      "Broad wings shingled with overlapping pigmented chitinous scales (Lepidoptera = 'scale-wing')",
      "Coiled straw-like siphoning proboscis formed from elongated maxillary galeae",
      "Clavate (club-tipped) antennae housing a time-compensated sun-compass clock",
      "Reduced brush-like forelegs diagnostic of Family Nymphalidae",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "3–5 days",
        description:
          "Ridged cream conical egg laid singly beneath Asclepias (milkweed) leaves.",
      },
      {
        stage: "Larva (Caterpillar)",
        duration: "10–14 days",
        description:
          "Banded caterpillar sequesters toxic cardiac glycosides across 5 voracious instars.",
      },
      {
        stage: "Pupa (Chrysalis)",
        duration: "10–14 days",
        description:
          "Jade-green chrysalis ringed with metallic gold dots; turns clear just before eclosion.",
      },
      {
        stage: "Adult (Imago)",
        duration: "2–6 weeks (8 mos migratory)",
        description:
          "Fall generation enters reproductive diapause and navigates thousands of kilometers south.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.6, 3.0, 3.4], target: [0, 0.15, 0] },
      head: { position: [1.2, 0.85, 2.4], target: [0, 0.18, 1.15] },
      thorax: { position: [2.0, 1.5, 1.2], target: [0, 0.18, 0.1] },
      abdomen: { position: [2.2, 1.3, -2.5], target: [0, 0.0, -1.2] },
      dorsal: { position: [0.05, 5.4, 0.05], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -4.4, 1.2], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "bf-head-capsule",
        meshId: "head_capsule",
        name: "Compact Head Capsule",
        scientificTerm: "Cranium",
        region: "Head",
        position: [0, 0.18, 1.15],
        cameraOffset: [1.1, 0.65, 1.1],
        summary:
          "Rounded white-spotted black head housing the cibarial suction pump and navigation brain.",
        physiologicalFunction:
          "Integrates skylight polarization cues with antennal circadian rhythms during migration.",
        examNotes:
          "Adult Lepidoptera heads lack chewing musculature, devoting volume to optic lobes and the nectar pump.",
      },
      {
        id: "bf-compound-eyes",
        meshId: "compound_eyes",
        name: "Hemispherical Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.26, 0.22, 1.18],
        cameraOffset: [0.9, 0.5, 0.9],
        summary:
          "Bulbous eyes (~12,000 ommatidia) providing tetrachromatic vision across UV, blue, green, and red.",
        physiologicalFunction:
          "Detects polarized skylight in the dorsal rim area and vividly spots red/orange flowers.",
        examNotes:
          "Unlike honey bees, butterflies possess red-sensitive photoreceptors.",
      },
      {
        id: "bf-antennae",
        meshId: "antennae",
        name: "Clavate Antennae",
        scientificTerm: "Antennae Clavatae",
        region: "Head",
        position: [0.32, 0.45, 1.72],
        cameraOffset: [1.2, 0.7, 1.0],
        summary:
          "Long slender antennae terminating in distinct swollen sensory clubs.",
        physiologicalFunction:
          "Houses olfactory receptors AND the light-entrained molecular circadian clock for sun-compass navigation.",
        examNotes:
          "Taxonomic rule of thumb: butterflies have clubbed (clavate) antennae; moths typically have feathery or filiform antennae.",
      },
      {
        id: "bf-proboscis",
        meshId: "mouthparts",
        name: "Coiled Siphoning Proboscis",
        scientificTerm: "Haustellum (Maxillary Galeae)",
        region: "Head",
        position: [0, -0.22, 1.46],
        cameraOffset: [1.0, 0.2, 1.1],
        summary:
          "Watch-spring coiled feeding tube formed by two interlocking, elongated maxillary galeae.",
        physiologicalFunction:
          "Unrolls via hemolymph pressure to sip floral nectar; recoils elastically via resilin.",
        examNotes:
          "Adult Monarchs have lost functional mandibles—only their caterpillars chew milkweed leaves.",
      },
      {
        id: "bf-thorax",
        meshId: "thorax",
        name: "Muscular Thorax",
        scientificTerm: "Mesothorax & Metathorax",
        region: "Thorax",
        position: [0, 0.16, 0.18],
        cameraOffset: [1.4, 0.9, 1.1],
        summary:
          "White-spotted thoracic box dominated by the mesothorax powering the broad forewings.",
        physiologicalFunction:
          "Synchronous flight muscles enable both slow flapping (~8 Hz) and effortless thermal soaring.",
        examNotes:
          "Synchronous muscles require 1 nerve impulse per wingbeat, unlike bees and flies.",
      },
      {
        id: "bf-wings",
        meshId: "wings",
        name: "Aposematic Scaled Wings",
        scientificTerm: "Alae Squamatae",
        region: "Thorax",
        position: [1.75, 0.42, 0.15],
        cameraOffset: [2.0, 2.2, 1.6],
        summary:
          "Expansive orange wings framed in black veins and white marginal spots, tiled with microscopic scales.",
        physiologicalFunction:
          "Scales boost aerodynamics, regulate solar basking, and advertise cardenolide toxicity.",
        examNotes:
          "Males bear a black scent-scale patch (androconia) on each hindwing vein; females have thicker dark veins.",
      },
      {
        id: "bf-legs",
        meshId: "legs",
        name: "Tarsal Taste Legs",
        scientificTerm: "Pedes (Brush-Footed)",
        region: "Thorax",
        position: [0.48, -0.45, 0.05],
        cameraOffset: [1.3, 0.3, 1.0],
        summary:
          "Four walking legs plus a reduced pair of folded brush-like prothoracic legs.",
        physiologicalFunction:
          "Tarsal chemoreceptors allow females to 'taste' milkweed chemistry by drumming leaves before oviposition.",
        examNotes:
          "Nymphalidae ('brush-footed' butterflies) appear four-legged at rest.",
      },
      {
        id: "bf-abdomen",
        meshId: "abdomen",
        name: "Slender Abdomen",
        scientificTerm: "Abdomen",
        region: "Abdomen",
        position: [0, 0.0, -1.15],
        cameraOffset: [1.6, 0.9, -1.2],
        summary:
          "Streamlined dark abdomen packed with lipid reserves for overwintering.",
        physiologicalFunction:
          "Fat body synthesizes triglyceride fuel sustaining months of migration and dormancy.",
        examNotes:
          "Migratory monarchs store up to 125% of their dry body weight in lipids.",
      },
      {
        id: "bf-spiracles",
        meshId: "spiracles",
        name: "Lateral Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.28, -0.02, -0.95],
        cameraOffset: [1.1, 0.4, -0.6],
        summary:
          "Pleural respiratory pores supplying oxygen to flight muscles and fat body.",
        physiologicalFunction:
          "Balances aerobic flight demand with water retention at high-altitude overwintering sites.",
        examNotes:
          "Ringed with hydrophobic scales that repel rain droplets.",
      },
      {
        id: "bf-terminal",
        meshId: "terminal_structure",
        name: "Terminal Claspers & Hairpencils",
        scientificTerm: "Valvae / Ovipositor",
        region: "Abdomen",
        position: [0, -0.02, -2.02],
        cameraOffset: [1.1, 0.5, -1.1],
        summary:
          "Posterior reproductive sclerites and eversible male pheromone hairpencils.",
        physiologicalFunction:
          "Disperses alkaloid courtship pheromones and guides precise single-egg placement.",
        examNotes:
          "Genital sclerites enforce species-specific 'lock-and-key' reproductive isolation.",
      },
      {
        id: "bf-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.16, -0.75],
        cameraOffset: [1.4, 0.8, -0.6],
        summary:
          "Contractile dorsal heart capable of periodic heartbeat reversal for thermoregulation.",
        physiologicalFunction:
          "Circulates sugars, lipophorins, and defensive cardenolides; inflates newly emerged wings.",
        examNotes:
          "Heartbeat reversal helps shunt heat between the sun-warmed thorax and cooler abdomen.",
      },
      {
        id: "bf-digestive-tract",
        meshId: "digestive_tract",
        name: "Nectar-Processing Gut",
        scientificTerm: "Canalis Alimentarius",
        region: "Internal",
        position: [0, 0.0, -0.65],
        cameraOffset: [1.4, 0.5, -0.6],
        summary:
          "Delicate liquid-adapted gut specialized for sucrose hydrolysis.",
        physiologicalFunction:
          "Rapidly converts floral nectar into flight glucose and migratory triglycerides.",
        examNotes:
          "Completely rebuilt from the larval leaf-chewing gut during metamorphosis.",
      },
      {
        id: "bf-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.14, -0.5],
        cameraOffset: [1.4, 0.3, -0.5],
        summary:
          "Condensed ventral cord with a fused pterothoracic ganglion.",
        physiologicalFunction:
          "Relays navigational bearings from the brain's central complex to flight motor neurons.",
        examNotes:
          "Shows strong ganglionic fusion compared to the caterpillar's segmented nerve chain.",
      },
    ],
  },

  {
    id: "oryctes-nasicornis",
    commonName: "Rhinoceros Beetle",
    scientificName: "Oryctes nasicornis",
    category: "Insects",
    accentColor: "#b45309",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Coleoptera",
      family: "Scarabaeidae",
      genus: "Oryctes",
      species: "O. nasicornis",
    },
    metamorphosis: "Holometabolous",
    symmetry: "Bilateral",
    mouthparts: "Chewing (Mandibulate)",
    wingType: "Hardened Elytra + Folded Hindwings",
    respiratorySystem: "Subelytral Spiracles & Tracheae",
    circulatorySystem: "Open (Dorsal Vessel)",
    skeletonType: "Heavily Armored Glossy Cuticle",
    averageLengthMm: "25–45 mm",
    habitat: "Decaying oak woodlands, leaf litter, and humus-rich soils",
    ecologicalRole:
      "Vital saproxylic decomposer recycling dead hardwood and lignocellulose into forest humus.",
    diagnosticTraits: [
      "Hardened convex forewings (elytra) meeting cleanly along a straight dorsal midline suture",
      "Curved male cephalic horn used in territorial wrestling matches",
      "Lamellate (fan-like) antennae diagnostic of Family Scarabaeidae",
      "Stout, tooth-edged fossorial (digging) tibiae",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "2–3 weeks",
        description:
          "Oval white eggs deposited in decaying hardwood sawdust or compost.",
      },
      {
        stage: "Larva (White Grub)",
        duration: "2–4 years",
        description:
          "C-shaped scarabaeiform grub housing cellulolytic gut microbes to digest dead wood.",
      },
      {
        stage: "Pupa",
        duration: "4–6 weeks",
        description:
          "Exarate pupa inside a hardened earthen chamber with the developing horn already sculpted.",
      },
      {
        stage: "Adult (Imago)",
        duration: "2–4 months",
        description:
          "Nocturnal armored beetle; males joust with horns while females seek decaying timber.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.6, 2.4, 3.6], target: [0, 0.08, -0.05] },
      head: { position: [1.5, 1.0, 2.8], target: [0, 0.25, 1.38] },
      thorax: { position: [2.1, 1.5, 1.4], target: [0, 0.3, 0.45] },
      abdomen: { position: [2.2, 1.5, -2.5], target: [0, 0.1, -0.95] },
      dorsal: { position: [0.05, 4.8, 0.1], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -3.8, 1.4], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "bt-horn",
        meshId: "head_horn",
        name: "Cephalic Horn",
        scientificTerm: "Cornu Cephalicum",
        region: "Head",
        position: [0, 0.64, 1.72],
        cameraOffset: [1.3, 0.8, 1.2],
        summary:
          "Dramatic, posteriorly swept cuticular weapon projecting from the male cranium.",
        physiologicalFunction:
          "Pries rival males off branches and mating sites; scales with extreme positive allometry.",
        examNotes:
          "Textbook model of intrasexual selection and male dimorphism—females lack the curved horn.",
      },
      {
        id: "bt-head-capsule",
        meshId: "head_capsule",
        name: "Armored Head Capsule",
        scientificTerm: "Cranium",
        region: "Head",
        position: [0, 0.12, 1.32],
        cameraOffset: [1.2, 0.6, 1.2],
        summary:
          "Compact heavily sclerotized prognathous head recessed beneath the pronotal shield.",
        physiologicalFunction:
          "Withstands intense torque during horn combat and soil bulldozing.",
        examNotes:
          "Crosslinked sclerotin endocuticle produces remarkable crush resistance.",
      },
      {
        id: "bt-compound-eyes",
        meshId: "compound_eyes",
        name: "Superposition Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.32, 0.16, 1.36],
        cameraOffset: [1.0, 0.5, 0.9],
        summary:
          "Dark laterally shielded compound eyes partially bisected by an armored ridge (canthus).",
        physiologicalFunction:
          "Optical superposition pools scarce nighttime photons for crepuscular flight navigation.",
        examNotes:
          "Contrast superposition eyes (nocturnal insects) with apposition eyes (diurnal bees/dragonflies).",
      },
      {
        id: "bt-antennae",
        meshId: "antennae",
        name: "Lamellate Antennae",
        scientificTerm: "Antennae Lamellatae",
        region: "Head",
        position: [0.42, 0.08, 1.62],
        cameraOffset: [1.1, 0.5, 1.0],
        summary:
          "Short antennae ending in three movable, leaf-like plates (lamellae) that fan open.",
        physiologicalFunction:
          "Exposes dense olfactory sensilla for sap and mates; snaps closed when burrowing.",
        examNotes:
          "Number-one synapomorphy of Superfamily Scarabaeoidea.",
      },
      {
        id: "bt-mouthparts",
        meshId: "mouthparts",
        name: "Mandibulate Mouthparts",
        scientificTerm: "Mandibulae & Maxillae",
        region: "Head",
        position: [0, -0.14, 1.54],
        cameraOffset: [1.0, 0.2, 1.1],
        summary:
          "Stout sclerotized jaws paired with brush-like maxillae for lapping sap.",
        physiologicalFunction:
          "Adults survive mostly on larval fat stores while occasionally drinking tree exudates.",
        examNotes:
          "Contrast brief adult feeding with the 3-year wood-chewing grub stage.",
      },
      {
        id: "bt-pronotum",
        meshId: "thorax",
        name: "Sculpted Pronotum",
        scientificTerm: "Pronotum",
        region: "Thorax",
        position: [0, 0.44, 0.52],
        cameraOffset: [1.6, 1.0, 1.2],
        summary:
          "Massive domed prothoracic armor bearing a three-toothed transverse dorsal crest.",
        physiologicalFunction:
          "Anchors lifting muscles enabling the beetle to move over 30× its body mass.",
        examNotes:
          "A small triangular mesothoracic plate (scutellum) sits between the pronotum and elytral bases.",
      },
      {
        id: "bt-elytra",
        meshId: "wings",
        name: "Hardened Elytra",
        scientificTerm: "Elytra (Modified Forewings)",
        region: "Thorax",
        position: [0.58, 0.42, -0.68],
        cameraOffset: [1.8, 1.3, -0.5],
        summary:
          "Glossy mahogany-chestnut wing covers meeting seamlessly along a straight central suture.",
        physiologicalFunction:
          "Forms a waterproof, crush-proof carapace sealing folded membranous hindwings and moisture.",
        examNotes:
          "Coleoptera ('sheath-wing') is the most speciose animal order (>400,000 described species).",
      },
      {
        id: "bt-legs",
        meshId: "legs",
        name: "Fossorial Spiny Legs",
        scientificTerm: "Pedes Fossorii",
        region: "Thorax",
        position: [0.85, -0.35, 0.15],
        cameraOffset: [1.5, 0.4, 1.1],
        summary:
          "Armored legs with flattened, toothed fore-tibiae and heavy curved tarsal claws.",
        physiologicalFunction:
          "Excavates tunnels rapidly through soil and rotting timber.",
        examNotes:
          "Classic example of fossorial leg modification in Coleoptera.",
      },
      {
        id: "bt-abdomen",
        meshId: "abdomen",
        name: "Protected Abdomen & Pygidium",
        scientificTerm: "Abdomen & Pygidium",
        region: "Abdomen",
        position: [0, -0.08, -0.95],
        cameraOffset: [1.6, 0.6, -1.2],
        summary:
          "Broad ventrally armored abdomen with soft dorsal tergites shielded beneath the elytra.",
        physiologicalFunction:
          "Stores multi-year larval lipid reserves and encloses a humid subelytral chamber.",
        examNotes:
          "The exposed terminal dorsal plate extending past the elytra is the pygidium.",
      },
      {
        id: "bt-spiracles",
        meshId: "spiracles",
        name: "Subelytral Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.56, -0.05, -0.85],
        cameraOffset: [1.3, 0.4, -0.6],
        summary:
          "Abdominal respiratory pores opening safely inside the sealed subelytral air space.",
        physiologicalFunction:
          "Prevents desiccation and keeps soil grit out of the tracheae during burrowing.",
        examNotes:
          "Key evolutionary driver of beetle terrestrial dominance.",
      },
      {
        id: "bt-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.18, -0.65],
        cameraOffset: [1.5, 0.8, -0.6],
        summary:
          "Tubular heart running beneath the glossy elytra.",
        physiologicalFunction:
          "Pumps lipid-rich hemolymph forward to fuel heavy flight muscles.",
        examNotes:
          "Lower X-Ray opacity to view internal organs directly through the mahogany elytra.",
      },
      {
        id: "bt-digestive-tract",
        meshId: "digestive_tract",
        name: "Alimentary Canal",
        scientificTerm: "Canalis Alimentarius",
        region: "Internal",
        position: [0, -0.02, -0.55],
        cameraOffset: [1.5, 0.5, -0.5],
        summary:
          "Compact adult digestive tract paired with water-conserving Malpighian tubules.",
        physiologicalFunction:
          "Reabsorbs water while excreting dry uric acid crystals.",
        examNotes:
          "Larval hindguts contain a massive microbial fermentation paunch for cellulose breakdown.",
      },
      {
        id: "bt-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.18, -0.45],
        cameraOffset: [1.5, 0.3, -0.4],
        summary:
          "Ventral double cord with concentrated thoracic ganglia driving heavy fossorial limbs.",
        physiologicalFunction:
          "Coordinates alternating tripod walking, burrowing, and defensive stridulation.",
        examNotes:
          "Scarabaeidae fuse posterior abdominal ganglia forward into the thorax.",
      },
    ],
  },

  {
    id: "musca-domestica",
    commonName: "Common House Fly",
    scientificName: "Musca domestica",
    category: "Insects",
    accentColor: "#38bdf8",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Diptera",
      family: "Muscidae",
      genus: "Musca",
      species: "M. domestica",
    },
    metamorphosis: "Holometabolous",
    symmetry: "Bilateral",
    mouthparts: "Sponging (Labellum)",
    wingType: "Dipterous (2 Wings + 2 Halteres)",
    respiratorySystem: "High-Flow Tracheae & Air Sacs",
    circulatorySystem: "Open (Dorsal Heart)",
    skeletonType: "Bristled Chitinous Exoskeleton",
    averageLengthMm: "6–7.5 mm",
    habitat: "Synanthropic; ubiquitous in urban, domestic, and agricultural habitats",
    ecologicalRole:
      "Rapid decomposer of organic matter and medically important mechanical vector of enteric pathogens.",
    diagnosticTraits: [
      "Single functional pair of mesothoracic wings (Diptera = 'two-wing')",
      "Hindwings transformed into club-shaped gyroscopic balancing organs (halteres)",
      "Fleshy, retractable sponging proboscis tipped with a grooved labellum",
      "Four crisp black longitudinal stripes (vittae) on a slate-gray mesonotum",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "8–24 hours",
        description:
          "Batches of 75–150 banana-shaped white eggs deposited on moist decaying organic substrates.",
      },
      {
        stage: "Larva (Maggot)",
        duration: "3–5 days",
        description:
          "Acephale (headless), legless larva feeding with sclerotized mouth hooks across 3 instars.",
      },
      {
        stage: "Pupa (Puparium)",
        duration: "3–6 days",
        description:
          "Coarctate pupa sealed inside the tanned barrel-shaped skin of the 3rd larval instar.",
      },
      {
        stage: "Adult (Imago)",
        duration: "15–30 days",
        description:
          "Inflates an eversible frontal sac (ptilinum) on the head to pop open the puparium cap.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.2, 2.2, 3.3], target: [0, 0.05, 0] },
      head: { position: [1.2, 0.8, 2.4], target: [0, 0.16, 1.1] },
      thorax: { position: [1.9, 1.4, 1.1], target: [0, 0.22, 0.15] },
      abdomen: { position: [2.0, 1.2, -2.3], target: [0, 0.0, -1.0] },
      dorsal: { position: [0.05, 4.4, 0.05], target: [0, 0, -0.1] },
      ventral: { position: [0.2, -3.5, 1.3], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "fly-head-capsule",
        meshId: "head_capsule",
        name: "Mobile Head Capsule",
        scientificTerm: "Cranium",
        region: "Head",
        position: [0, 0.16, 1.1],
        cameraOffset: [1.0, 0.6, 1.1],
        summary:
          "Agile head balanced on a narrow neck and almost entirely wrapped by red eyes.",
        physiologicalFunction:
          "Stabilizes gaze during banked aerobatic turns; bears the ptilinal suture.",
        examNotes:
          "Cyclorrhaphan flies use the inflatable ptilinum to break free from the puparium.",
      },
      {
        id: "fly-compound-eyes",
        meshId: "compound_eyes",
        name: "Crimson Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.32, 0.22, 1.16],
        cameraOffset: [0.9, 0.5, 0.9],
        summary:
          "Enormous brick-red compound eyes (~4,000 ommatidia) with ultra-fast neural vision.",
        physiologicalFunction:
          "Flicker-fusion rate of ~250–300 Hz makes human movements look like slow motion.",
        examNotes:
          "Males are nearly holoptic (eyes close dorsally); females are dichoptic (wider vertex).",
      },
      {
        id: "fly-antennae",
        meshId: "antennae",
        name: "Aristate Antennae",
        scientificTerm: "Antennae Aristatae",
        region: "Head",
        position: [0.14, 0.18, 1.46],
        cameraOffset: [0.9, 0.5, 0.9],
        summary:
          "Compact 3-segmented antennae sporting a feathered sensory bristle (arista).",
        physiologicalFunction:
          "Measures airflow velocity and detects fermentation/decay odors.",
        examNotes:
          "Aristate antennae are diagnostic of higher Diptera (Muscomorpha).",
      },
      {
        id: "fly-mouthparts",
        meshId: "mouthparts",
        name: "Sponging Labellum",
        scientificTerm: "Proboscis & Labellum",
        region: "Head",
        position: [0, -0.28, 1.24],
        cameraOffset: [1.0, 0.1, 1.1],
        summary:
          "Fleshy retractable proboscis ending in a two-lobed sponge crisscrossed by pseudotracheae.",
        physiologicalFunction:
          "Regurgitates digestive saliva onto solid food and draws liquefied slurry upward by capillarity.",
        examNotes:
          "House flies CANNOT bite—they lack piercing stylets.",
      },
      {
        id: "fly-thorax",
        meshId: "thorax",
        name: "4-Striped Mesothorax",
        scientificTerm: "Mesothorax (4 Vittae)",
        region: "Thorax",
        position: [0, 0.24, 0.18],
        cameraOffset: [1.4, 0.9, 1.0],
        summary:
          "Globular slate-gray thorax marked by four dark longitudinal stripes (vittae).",
        physiologicalFunction:
          "Enlarged mesothorax houses huge asynchronous flight muscles driving ~200 Hz wingbeats.",
        examNotes:
          "Four dark thoracic vittae on gray cuticle is the classic field ID mark for Musca domestica.",
      },
      {
        id: "fly-wings",
        meshId: "wings",
        name: "Mesothoracic Flight Wings",
        scientificTerm: "Alae Mesothoracicae",
        region: "Thorax",
        position: [1.05, 0.45, -0.05],
        cameraOffset: [1.5, 1.2, 1.1],
        summary:
          "Single pair of glassy iridescent wings with a sharp forward bend in vein M1+2.",
        physiologicalFunction:
          "Delivers instantaneous hovering, tight turns, and inverted ceiling landings.",
        examNotes:
          "Angular bend in the 4th longitudinal vein separates Musca from lookalike biting stable flies.",
      },
      {
        id: "fly-halteres",
        meshId: "halteres",
        name: "Halteres (Gyroscopes)",
        scientificTerm: "Halteres (Modified Hindwings)",
        region: "Thorax",
        position: [0.46, 0.12, -0.35],
        cameraOffset: [1.1, 0.6, -0.2],
        summary:
          "Pair of yellow drumstick-shaped vibrating organs located just behind the wing roots.",
        physiologicalFunction:
          "Detect Coriolis forces during body rotation—acting as biological vibrating-structure gyroscopes.",
        examNotes:
          "Exam favorite! Halteres are homologous to hindwings and define Order Diptera.",
      },
      {
        id: "fly-legs",
        meshId: "legs",
        name: "Pulvilli-Tipped Legs",
        scientificTerm: "Pedes & Pulvilli",
        region: "Thorax",
        position: [0.65, -0.45, 0.05],
        cameraOffset: [1.3, 0.3, 1.0],
        summary:
          "Six bristly legs tipped with paired claws and sticky glandular footpads (pulvilli).",
        physiologicalFunction:
          "Secretes lipid nanodroplets for walking upside-down on glass while tasting surfaces with tarsal sensilla.",
        examNotes:
          "Sticky pulvilli pick up pathogens from filth, enabling mechanical disease transmission.",
      },
      {
        id: "fly-abdomen",
        meshId: "abdomen",
        name: "Checkered Abdomen",
        scientificTerm: "Abdomen",
        region: "Abdomen",
        position: [0, 0.02, -1.02],
        cameraOffset: [1.5, 0.8, -1.1],
        summary:
          "Compact ovoid gray-and-buff checkered abdomen with a dark median stripe.",
        physiologicalFunction:
          "Houses large air sacs, crop, and telescoping reproductive segments.",
        examNotes:
          "Only 4–5 segments show externally; terminal segments telescope inward as the ovipositor.",
      },
      {
        id: "fly-spiracles",
        meshId: "spiracles",
        name: "Abdominal Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.45, -0.02, -0.92],
        cameraOffset: [1.1, 0.4, -0.5],
        summary:
          "Lateral respiratory pores feeding expansive internal air sacs.",
        physiologicalFunction:
          "Sustains one of the highest mass-specific aerobic metabolic rates in Animalia.",
        examNotes:
          "Forensic entomologists identify maggot species by their posterior spiracular slit patterns.",
      },
      {
        id: "fly-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.2, -0.68],
        cameraOffset: [1.4, 0.8, -0.6],
        summary:
          "Dorsal contractile heart circulating trehalose-rich hemolymph.",
        physiologicalFunction:
          "Delivers flight fuel rapidly to hyperactive mesothoracic muscles.",
        examNotes:
          "Slide X-Ray opacity down to inspect dorsal-to-ventral organ stacking.",
      },
      {
        id: "fly-digestive-tract",
        meshId: "digestive_tract",
        name: "Alimentary Canal & Crop",
        scientificTerm: "Canalis Alimentarius",
        region: "Internal",
        position: [0, 0.0, -0.58],
        cameraOffset: [1.4, 0.5, -0.5],
        summary:
          "Liquid-feeding gut with a stalked ventral crop for rapid fluid gorging.",
        physiologicalFunction:
          "Stores liquid meals and supplies enzymatic regurgitation droplets.",
        examNotes:
          "Peritrophic matrix in the midgut shields gut epithelium from ingested bacteria.",
      },
      {
        id: "fly-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Thoracico-Abdominal Ganglion",
        scientificTerm: "Ganglion Thoracico-Abdominale",
        region: "Internal",
        position: [0, -0.15, -0.35],
        cameraOffset: [1.4, 0.3, -0.4],
        summary:
          "Fused ventral nervous center uniting all thoracic and abdominal ganglia.",
        physiologicalFunction:
          "Allows haltere equilibrium signals to steer flight muscles within 5 milliseconds.",
        examNotes:
          "Higher Diptera show the highest ganglionic condensation in Insecta.",
      },
    ],
  },

  {
    id: "pachydiplax-longipennis",
    commonName: "Blue Dasher Dragonfly",
    scientificName: "Pachydiplax longipennis",
    category: "Insects",
    accentColor: "#06b6d4",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Odonata",
      family: "Libellulidae",
      genus: "Pachydiplax",
      species: "P. longipennis",
    },
    metamorphosis: "Hemimetabolous",
    symmetry: "Bilateral",
    mouthparts: "Chewing (Raptorial Mandibles)",
    wingType: "Reticulated Outstretched Wings (Paleoptera)",
    respiratorySystem: "Aerial Spiracles (Adult) / Rectal Gills (Naiad)",
    circulatorySystem: "Open (Elongate Dorsal Heart)",
    skeletonType: "Metallic Pruinose Chitin Cuticle",
    averageLengthMm: "25–43 mm",
    habitat: "Freshwater ponds, marshes, ditches, and slow streams",
    ecologicalRole:
      "Apex aerial insectivore with >95% hunting capture success, heavily suppressing mosquito populations.",
    diagnosticTraits: [
      "Four independently driven reticulated wings with dark pterostigma; cannot fold flat (Paleoptera)",
      "Direct synchronous flight muscles permitting hovering, hairpin turns, and backward flight",
      "Enormous emerald wrap-around compound eyes (~28,000 ommatidia each)",
      "Obliquely skewed synthorax angling spiny raptorial legs forward into an aerial prey basket",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "1–3 weeks",
        description:
          "Female taps the pond surface with her abdominal tip to wash hundreds of eggs into the water.",
      },
      {
        stage: "Aquatic Naiad",
        duration: "3–12 months",
        description:
          "Underwater ambush predator breathing via internal rectal gills (also used for jet propulsion) and striking with a hinged labial mask.",
      },
      {
        stage: "Adult (Imago)",
        duration: "3–8 weeks",
        description:
          "Climbs emergent reeds for final molt; mature males develop waxy powder-blue abdominal pruinosity.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.2, 2.7, 3.8], target: [0, 0.1, -0.35] },
      head: { position: [1.3, 0.9, 2.6], target: [0, 0.22, 1.32] },
      thorax: { position: [2.1, 1.4, 1.4], target: [0, 0.2, 0.35] },
      abdomen: { position: [2.8, 1.3, -3.4], target: [0, 0.05, -1.65] },
      dorsal: { position: [0.05, 5.8, -0.2], target: [0, 0.1, -0.4] },
      ventral: { position: [0.2, -4.5, 1.2], target: [0, 0, -0.3] },
    },
    parts: [
      {
        id: "df-head-capsule",
        meshId: "head_capsule",
        name: "Swiveling Head Capsule",
        scientificTerm: "Cranium (White Frons)",
        region: "Head",
        position: [0, 0.22, 1.32],
        cameraOffset: [1.1, 0.6, 1.1],
        summary:
          "Ultra-mobile head balanced on a narrow neck with a bright white face (frons).",
        physiologicalFunction:
          "Locks prey onto the high-resolution dorsal eye fovea throughout midair interception.",
        examNotes:
          "Bright white frons contrasting with emerald eyes is diagnostic of Pachydiplax longipennis.",
      },
      {
        id: "df-compound-eyes",
        meshId: "compound_eyes",
        name: "Holoptic Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.34, 0.28, 1.34],
        cameraOffset: [1.0, 0.5, 0.9],
        summary:
          "Massive emerald-teal wrap-around eyes touching dorsally with ~28,000 ommatidia per eye.",
        physiologicalFunction:
          "Up to 30 visual opsins enable hyper-spectral vision and real-time predictive target tracking.",
        examNotes:
          "Dragonflies (Anisoptera) have touching/nearly touching eyes; damselflies (Zygoptera) have separated eyes.",
      },
      {
        id: "df-antennae",
        meshId: "antennae",
        name: "Setaceous Antennae",
        scientificTerm: "Antennae Setaceae",
        region: "Head",
        position: [0.16, 0.32, 1.66],
        cameraOffset: [0.9, 0.5, 0.9],
        summary:
          "Tiny bristle-like antennae reduced to short hairs between the eyes.",
        physiologicalFunction:
          "Measures airspeed and boundary-layer flow while vision handles hunting.",
        examNotes:
          "Setaceous antennae reflect Odonata's extreme sensory shift toward sight.",
      },
      {
        id: "df-mouthparts",
        meshId: "mouthparts",
        name: "Raptorial Chewing Jaws",
        scientificTerm: "Mandibulae & Labium",
        region: "Head",
        position: [0, -0.15, 1.45],
        cameraOffset: [1.0, 0.2, 1.0],
        summary:
          "Razor-toothed mandibles capable of shredding insect prey on the wing.",
        physiologicalFunction:
          "Rapidly consumes midges and mosquitoes mid-flight.",
        examNotes:
          "Order name Odonata ('toothed ones') derives from the sharp serrations on these mandibles.",
      },
      {
        id: "df-thorax",
        meshId: "thorax",
        name: "Oblique Synthorax",
        scientificTerm: "Pterothorax (Synthorax)",
        region: "Thorax",
        position: [0, 0.2, 0.38],
        cameraOffset: [1.5, 0.9, 1.1],
        summary:
          "Tilted fused meso- and metathorax packed with direct flight muscles.",
        physiologicalFunction:
          "Shifts wings backward and legs forward into an aerial capture basket.",
        examNotes:
          "Direct flight muscles attach directly to wing bases—an ancestral Paleopteran trait.",
      },
      {
        id: "df-wings",
        meshId: "wings",
        name: "Reticulated Wings & Pterostigma",
        scientificTerm: "Alae Reticulatae & Pterostigma",
        region: "Thorax",
        position: [1.95, 0.38, 0.1],
        cameraOffset: [2.2, 2.0, 1.6],
        summary:
          "Four outstretched glassy wings with dense cross-veins and dark weighted pterostigma cells.",
        physiologicalFunction:
          "Weighted pterostigma damps aeroelastic wing flutter while corrugated veins add rigidity.",
        examNotes:
          "Paleoptera lack neopterous wing-folding axillary sclerites, so wings stay outstretched at rest.",
      },
      {
        id: "df-legs",
        meshId: "legs",
        name: "Raptorial Prey-Basket Legs",
        scientificTerm: "Pedes Raptoriales",
        region: "Thorax",
        position: [0.58, -0.45, 0.55],
        cameraOffset: [1.4, 0.3, 1.1],
        summary:
          "Six forward-angled legs lined with sharp interlocking tibial spines.",
        physiologicalFunction:
          "Scoops mosquitoes out of midair; used for perching rather than walking.",
        examNotes:
          "Dragonflies often perch in a vertical 'obelisk' posture to minimize solar heat absorption.",
      },
      {
        id: "df-abdomen",
        meshId: "abdomen",
        name: "Pruinose Blue Abdomen",
        scientificTerm: "Abdomen (10 Segments)",
        region: "Abdomen",
        position: [0, 0.04, -1.55],
        cameraOffset: [2.0, 1.0, -1.5],
        summary:
          "Slender 10-segmented powder-blue abdomen acting as an aerodynamic rudder.",
        physiologicalFunction:
          "Stabilizes pitch during hovering and carries unique secondary male genitalia on segments 2–3.",
        examNotes:
          "Mating pairs form the iconic 'wheel' posture due to secondary genitalia on ventral segment 2.",
      },
      {
        id: "df-spiracles",
        meshId: "spiracles",
        name: "Abdominal Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.22, 0.0, -1.3],
        cameraOffset: [1.2, 0.4, -0.7],
        summary:
          "Small lateral tracheal openings replacing larval rectal gills after emergence.",
        physiologicalFunction:
          "Delivers continuous oxygen to high-output visual and flight tissues.",
        examNotes:
          "Illustrates dramatic respiratory shift from aquatic naiad to terrestrial adult.",
      },
      {
        id: "df-terminal",
        meshId: "terminal_structure",
        name: "Terminal Claspers (Cerci)",
        scientificTerm: "Cerci & Epiproct",
        region: "Abdomen",
        position: [0, 0.04, -2.95],
        cameraOffset: [1.2, 0.6, -1.3],
        summary:
          "Three-part terminal claspers (paired cerci + single epiproct) on segment 10.",
        physiologicalFunction:
          "Grips the female's head during tandem flight and oviposition guarding.",
        examNotes:
          "Anisoptera males have 3 terminal appendages; Zygoptera (damselflies) have 4.",
      },
      {
        id: "df-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Elongate Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.16, -1.1],
        cameraOffset: [1.7, 0.9, -0.9],
        summary:
          "Slender dorsal heart spanning the 10-segmented abdomen.",
        physiologicalFunction:
          "Pumps hemolymph anteriorly to sustain direct flight muscles and wing vein turgor.",
        examNotes:
          "Visible in X-Ray mode along the dorsal midline.",
      },
      {
        id: "df-digestive-tract",
        meshId: "digestive_tract",
        name: "Predatory Alimentary Canal",
        scientificTerm: "Canalis Alimentarius",
        region: "Internal",
        position: [0, 0.02, -0.95],
        cameraOffset: [1.7, 0.6, -0.8],
        summary:
          "Straight carnivorous gut adapted for high-protein insect diets.",
        physiologicalFunction:
          "Rapidly digests chitinous prey using potent protease enzymes.",
        examNotes:
          "Carnivorous insects possess shorter, straighter guts than herbivores.",
      },
      {
        id: "df-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.1, -0.8],
        cameraOffset: [1.7, 0.3, -0.7],
        summary:
          "Ladder-like ventral nerve cord carrying giant target-selective descending neurons.",
        physiologicalFunction:
          "Feeds predictive interception calculations straight to wing steering muscles.",
        examNotes:
          "One of the fastest predictive visual-motor neural circuits in invertebrates.",
      },
    ],
  },

  {
    id: "mantis-religiosa",
    commonName: "European Praying Mantis",
    scientificName: "Mantis religiosa",
    category: "Insects",
    accentColor: "#10b981",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Mantodea",
      family: "Mantidae",
      genus: "Mantis",
      species: "M. religiosa",
    },
    metamorphosis: "Hemimetabolous",
    symmetry: "Bilateral",
    mouthparts: "Chewing (Predatory Mandibles)",
    wingType: "Leathery Tegmina & Fan Hindwings",
    respiratorySystem: "Tracheal System & Spiracles",
    circulatorySystem: "Open (Dorsal Vessel)",
    skeletonType: "Cryptic Foliage-Mimic Exoskeleton",
    averageLengthMm: "50–75 mm",
    habitat: "Sunlit meadows, shrubs, and woodland margins",
    ecologicalRole:
      "Cryptic sit-and-wait ambush predator regulating diverse herbivorous and pollinating insects.",
    diagnosticTraits: [
      "Triangular head capable of rotating 180° with true stereoscopic binocular depth perception",
      "Greatly elongated prothorax elevating the raptorial forelegs above foliage",
      "Jackknife raptorial forelegs lined with interlocking femoral and tibial spines",
      "Single median ultrasonic ear (cyclopean ear) on the ventral metathorax to evade bats",
    ],
    lifeCycle: [
      {
        stage: "Ootheca (Egg Case)",
        duration: "Overwinter (4–6 months)",
        description:
          "Female whips proteinaceous foam around 100–200 eggs on stems; hardens into an insulated ootheca.",
      },
      {
        stage: "Nymph (Instars 1–7)",
        duration: "2–3 months",
        description:
          "Miniature wingless ambush predators that molt while hanging upside down until adult wings form.",
      },
      {
        stage: "Adult (Imago)",
        duration: "4–6 months",
        description:
          "Fully winged solitary ambush predator; exhibits famous sexual cannibalism in ~15–25% of matings.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.2, 2.5, 4.1], target: [0, 0.25, 0.1] },
      head: { position: [1.3, 1.3, 3.0], target: [0, 0.78, 1.55] },
      thorax: { position: [2.2, 1.5, 1.8], target: [0, 0.45, 0.65] },
      abdomen: { position: [2.5, 1.2, -2.8], target: [0, -0.05, -1.2] },
      dorsal: { position: [0.05, 5.5, 0.2], target: [0, 0.1, 0] },
      ventral: { position: [0.2, -4.0, 1.6], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "mn-head",
        meshId: "head_capsule",
        name: "Triangular Swiveling Head",
        scientificTerm: "Cranium (180° Cervical Mobility)",
        region: "Head",
        position: [0, 0.76, 1.54],
        cameraOffset: [1.1, 0.6, 1.2],
        summary:
          "Inverted triangular head rotating up to 180° on a flexible neck to track passing prey.",
        physiologicalFunction:
          "Allows the mantis to scan its environment without moving its camouflaged body.",
        examNotes:
          "Mantises are the ONLY insects able to look directly over their own shoulders.",
      },
      {
        id: "mn-eyes",
        meshId: "compound_eyes",
        name: "Stereoscopic Eyes & Pseudopupil",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.28, 0.84, 1.58],
        cameraOffset: [0.95, 0.5, 0.95],
        summary:
          "Widely spaced bulbous compound eyes producing true 3D binocular depth perception.",
        physiologicalFunction:
          "Computes exact strike distance in milliseconds; dark 'pseudopupil' spot follows the observer.",
        examNotes:
          "The dark dot inside a mantis eye is an optical illusion (pseudopupil) caused by light-absorbing ommatidia aligned with your gaze.",
      },
      {
        id: "mn-antennae",
        meshId: "antennae",
        name: "Filiform Antennae",
        scientificTerm: "Antennae Filiformes",
        region: "Head",
        position: [0.22, 0.98, 1.98],
        cameraOffset: [1.1, 0.6, 1.1],
        summary:
          "Long, delicate thread-like sensory filaments projecting above the eyes.",
        physiologicalFunction:
          "Detects female volatile pheromones (longer in males) and subtle air turbulence.",
        examNotes:
          "Mantodea, Blattodea (cockroaches & termites) together form Superorder Dictyoptera.",
      },
      {
        id: "mn-mouthparts",
        meshId: "mouthparts",
        name: "Predatory Mandibles",
        scientificTerm: "Mandibulae",
        region: "Head",
        position: [0, 0.48, 1.62],
        cameraOffset: [1.0, 0.25, 1.1],
        summary:
          "Sharp, heavily muscled chewing jaws positioned at the ventral apex of the triangular head.",
        physiologicalFunction:
          "Dismembers captured live prey held tightly in the spiked forelegs.",
        examNotes:
          "Chewing mouthparts remain generalized despite extreme predatory specialization of the forelegs.",
      },
      {
        id: "mn-prothorax",
        meshId: "thorax",
        name: "Elongated Prothorax",
        scientificTerm: "Prothorax (Pronotum)",
        region: "Thorax",
        position: [0, 0.45, 0.78],
        cameraOffset: [1.6, 1.0, 1.2],
        summary:
          "Gracefully lengthened, upright prothoracic neck carrying the raptorial forelegs.",
        physiologicalFunction:
          "Extends strike reach and mimics plant stems while keeping the eyes elevated.",
        examNotes:
          "Unlike dragonflies (enlarged pterothorax), mantises dramatically elongate the PROthorax.",
      },
      {
        id: "mn-raptorial-legs",
        meshId: "legs",
        name: "Raptorial Spiked Forelegs",
        scientificTerm: "Pedes Raptoriales",
        region: "Thorax",
        position: [0.46, 0.12, 1.35],
        cameraOffset: [1.5, 0.5, 1.4],
        summary:
          "Folded 'praying' forelegs with elongated coxae and double rows of razor spines on femur and tibia.",
        physiologicalFunction:
          "Snaps shut in ~50–70 milliseconds, impaling and locking prey before it can react.",
        examNotes:
          "Classic convergent evolution: Mantispidae (mantidflies, Order Neuroptera) evolved near-identical raptorial forelegs independently.",
      },
      {
        id: "mn-wings",
        meshId: "wings",
        name: "Leaf-Mimic Tegmina",
        scientificTerm: "Tegmina & Alae",
        region: "Thorax",
        position: [0.42, 0.32, -0.52],
        cameraOffset: [1.8, 1.1, 0.7],
        summary:
          "Foliage-green leathery forewings folded flat over translucent fan-like hindwings.",
        physiologicalFunction:
          "Provides leaf-vein camouflage at rest and flares suddenly in a startle (deimatic) threat display.",
        examNotes:
          "Males are sleeker and fly strongly at night; heavy gravid females rarely fly.",
      },
      {
        id: "mn-abdomen",
        meshId: "abdomen",
        name: "Broad Leaf-Shaped Abdomen",
        scientificTerm: "Abdomen",
        region: "Abdomen",
        position: [0, -0.02, -1.25],
        cameraOffset: [1.8, 0.9, -1.2],
        summary:
          "Flattened, broad abdomen that gently sways to mimic a breeze-blown leaf.",
        physiologicalFunction:
          "Houses large accessory glands that whip the foamy ootheca egg case.",
        examNotes:
          "Count ventral sternites to sex adult mantises: females show 6, males show 8.",
      },
      {
        id: "mn-spiracles",
        meshId: "spiracles",
        name: "Abdominal Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.38, -0.04, -1.08],
        cameraOffset: [1.2, 0.4, -0.6],
        summary:
          "Lateral tracheal pores along the abdominal pleura.",
        physiologicalFunction:
          "Delivers oxygen without requiring chest heaving that would betray camouflage.",
        examNotes:
          "Also look ventrally on the metathorax for the mantis's unique single ultrasonic bat-detecting ear.",
      },
      {
        id: "mn-terminal",
        meshId: "terminal_structure",
        name: "Multi-Segmented Cerci",
        scientificTerm: "Cerci",
        region: "Abdomen",
        position: [0, -0.02, -2.35],
        cameraOffset: [1.2, 0.5, -1.1],
        summary:
          "Paired, jointed sensory feelers at the posterior tip of the abdomen.",
        physiologicalFunction:
          "Detects vibrations and guides ootheca placement on twigs.",
        examNotes:
          "Multi-segmented cerci are a shared Dictyopteran character with cockroaches.",
      },
      {
        id: "mn-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.18, -0.8],
        cameraOffset: [1.6, 0.9, -0.6],
        summary:
          "Elongated dorsal heart pumping hemolymph forward through the long prothorax.",
        physiologicalFunction:
          "Maintains nutrient delivery and fluid pressure to the elevated head and forelegs.",
        examNotes:
          "Reveal with the X-Ray slider to inspect the internal body axis.",
      },
      {
        id: "mn-digestive-tract",
        meshId: "digestive_tract",
        name: "Carnivorous Gut",
        scientificTerm: "Canalis Alimentarius",
        region: "Internal",
        position: [0, 0.0, -0.65],
        cameraOffset: [1.6, 0.6, -0.5],
        summary:
          "Expandable crop and muscular gizzard suited for gorging on infrequent large prey.",
        physiologicalFunction:
          "Processes high-protein insect meals rapidly.",
        examNotes:
          "Mantises digest soft tissues while discarding tough legs and wings.",
      },
      {
        id: "mn-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.15, -0.5],
        cameraOffset: [1.6, 0.3, -0.4],
        summary:
          "Decentralized ventral ganglia controlling strike and mating reflexes.",
        physiologicalFunction:
          "Subesophageal ganglion normally inhibits male copulatory reflexes—explaining why decapitated males continue mating!",
        examNotes:
          "Classic zoology neurobiology case study of inhibitory neural control by the head ganglia.",
      },
    ],
  },

  {
    id: "magicicada-septendecim",
    commonName: "Periodical Cicada",
    scientificName: "Magicicada septendecim",
    category: "Insects",
    accentColor: "#ef4444",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Hemiptera",
      family: "Cicadidae",
      genus: "Magicicada",
      species: "M. septendecim",
    },
    metamorphosis: "Hemimetabolous",
    symmetry: "Bilateral",
    mouthparts: "Piercing-Sucking (Rostrum / Stylets)",
    wingType: "Roofed Clear Veined Wings (Homoptera)",
    respiratorySystem: "Tracheae & Acoustic Abdominal Air Sacs",
    circulatorySystem: "Open (Dorsal Vessel)",
    skeletonType: "Glossy Jet-Black Chitin Cuticle",
    averageLengthMm: "28–35 mm",
    habitat: "Eastern deciduous hardwood forests",
    ecologicalRole:
      "Prime-number synchronized mass-emerger creating a massive pulsed nutrient subsidy for forest food webs.",
    diagnosticTraits: [
      "Prime-numbered 17-year underground nymphal cycle enforcing predator satiation",
      "Needle-like piercing-sucking rostrum (beak) tapping deep plant xylem sap",
      "Crimson compound eyes and orange-veined translucent roof-folded wings",
      "Ribbed acoustic tymbals on the 1st abdominal segment producing >95 dB mating choruses",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "6–8 weeks",
        description:
          "Female slices Y-shaped slits into thin hardwood twigs with a saw-like ovipositor.",
      },
      {
        stage: "Subterranean Nymph",
        duration: "17 years",
        description:
          "Drops to soil and burrows with fossorial claws, sipping dilute root xylem sap across 5 instars.",
      },
      {
        stage: "Adult (Imago)",
        duration: "4–6 weeks",
        description:
          "Billions emerge synchronously when soil hits 18°C to chorus, mate, and seed the next brood.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.5, 2.3, 3.6], target: [0, 0.08, -0.05] },
      head: { position: [1.3, 0.85, 2.6], target: [0, 0.16, 1.25] },
      thorax: { position: [2.0, 1.4, 1.2], target: [0, 0.25, 0.2] },
      abdomen: { position: [2.2, 1.2, -2.5], target: [0, 0.0, -1.1] },
      dorsal: { position: [0.05, 4.7, 0.05], target: [0, 0, -0.1] },
      ventral: { position: [0.2, -3.7, 1.4], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "ci-head",
        meshId: "head_capsule",
        name: "Broad Blunt Head",
        scientificTerm: "Cranium & Postclypeus",
        region: "Head",
        position: [0, 0.18, 1.24],
        cameraOffset: [1.1, 0.6, 1.1],
        summary:
          "Wide blunt head featuring a huge striated front bulge (postclypeus) powering xylem suction.",
        physiologicalFunction:
          "Houses powerful cibarial dilator muscles generating strong negative pressure to pull xylem sap out of roots and stems.",
        examNotes:
          "Xylem sap is under negative tension in trees, requiring an oversized facial suction pump.",
      },
      {
        id: "ci-eyes",
        meshId: "compound_eyes",
        name: "Ruby-Red Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.42, 0.24, 1.26],
        cameraOffset: [1.0, 0.5, 0.9],
        summary:
          "Striking crimson bulbous eyes perched on the far lateral corners of the wide head.",
        physiologicalFunction:
          "Detects aerial avian predators and sunlit canopy chorus perches.",
        examNotes:
          "Bright red eyes + black thorax + orange wing veins uniquely identify Magicicada species.",
      },
      {
        id: "ci-ocelli",
        meshId: "ocelli",
        name: "Three Jewel Ocelli",
        scientificTerm: "Ocelli",
        region: "Head",
        position: [0, 0.38, 1.28],
        cameraOffset: [0.8, 0.7, 0.9],
        summary:
          "Three ruby simple eyes clustered between the compound eyes.",
        physiologicalFunction:
          "Measures ambient light level to synchronize dawn-to-dusk chorusing and flight stability.",
        examNotes:
          "Easy to spot on cicadas without magnification.",
      },
      {
        id: "ci-antennae",
        meshId: "antennae",
        name: "Short Bristle Antennae",
        scientificTerm: "Antennae Setaceae",
        region: "Head",
        position: [0.22, 0.26, 1.54],
        cameraOffset: [0.95, 0.5, 0.95],
        summary:
          "Short, bristle-like antennae tucked between the bulging postclypeus and eyes.",
        physiologicalFunction:
          "Senses twig texture and air movement.",
        examNotes:
          "Suborder Auchenorrhyncha (cicadas, leafhoppers, planthoppers) all share short bristle-like antennae.",
      },
      {
        id: "ci-rostrum",
        meshId: "mouthparts",
        name: "Piercing-Sucking Rostrum",
        scientificTerm: "Rostrum (Labial Sheath & Stylets)",
        region: "Head",
        position: [0, -0.26, 1.18],
        cameraOffset: [1.1, 0.1, 1.2],
        summary:
          "Elongated jointed beak enclosing four razor-thin piercing stylets tucked ventrally beneath the thorax.",
        physiologicalFunction:
          "Punctures tree bark directly into xylem vessels to siphon water and dilute amino acids.",
        examNotes:
          "The defining synapomorphy of Order Hemiptera ('true bugs') is this piercing-sucking rostrum!",
      },
      {
        id: "ci-thorax",
        meshId: "thorax",
        name: "Domed Muscular Thorax",
        scientificTerm: "Pronotum & Mesonotum",
        region: "Thorax",
        position: [0, 0.28, 0.22],
        cameraOffset: [1.5, 0.9, 1.1],
        summary:
          "Broad, jet-black armored thorax supporting powerful flight and acoustic muscles.",
        physiologicalFunction:
          "Houses wing muscles and shields the dorsal attachment of the acoustic tymbal apparatus.",
        examNotes:
          "Notice the distinct 'W' or cruciform elevation on the posterior mesonotum of cicadas.",
      },
      {
        id: "ci-wings",
        meshId: "wings",
        name: "Orange-Veined Roofed Wings",
        scientificTerm: "Alae Membranaceae",
        region: "Thorax",
        position: [0.85, 0.42, -0.35],
        cameraOffset: [1.7, 1.2, 0.9],
        summary:
          "Large transparent wings pitched tent-like over the body with vivid amber-orange veins.",
        physiologicalFunction:
          "Nanopillar surface microstructures make cicada wings superhydrophobic and physically bactericidal!",
        examNotes:
          "Unlike Heteroptera (half-leathery hemelytra), cicadas have uniformly clear membranous wings.",
      },
      {
        id: "ci-legs",
        meshId: "legs",
        name: "Spined Gripping Legs",
        scientificTerm: "Pedes",
        region: "Thorax",
        position: [0.68, -0.45, 0.1],
        cameraOffset: [1.4, 0.3, 1.1],
        summary:
          "Stout orange-banded legs with swollen, toothed fore-femora inherited from subterranean burrowing.",
        physiologicalFunction:
          "Grips vertical tree bark tightly during emergence and chorusing.",
        examNotes:
          "Empty nymphal exuviae (shed skins) cling to tree trunks using the nymph's enlarged digging fore-claws.",
      },
      {
        id: "ci-abdomen",
        meshId: "abdomen",
        name: "Hollow Acoustic Abdomen & Tymbals",
        scientificTerm: "Abdomen & Tymbala",
        region: "Abdomen",
        position: [0, 0.04, -1.05],
        cameraOffset: [1.6, 0.9, -1.2],
        summary:
          "Orange-striped abdomen largely hollowed into a resonating air chamber behind paired ribbed tymbals.",
        physiologicalFunction:
          "Tymbal muscles buckle cuticular ribs up to 400×/second; hollow air sacs amplify the mating song above 95 dB.",
        examNotes:
          "Only males have sound-producing tymbals; both sexes have ventral tympana (ears) to listen.",
      },
      {
        id: "ci-spiracles",
        meshId: "spiracles",
        name: "Abdominal Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.46, -0.02, -0.95],
        cameraOffset: [1.2, 0.4, -0.6],
        summary:
          "Lateral respiratory pores linked directly to the enormous acoustic air sacs.",
        physiologicalFunction:
          "Supplies oxygen while equalizing air pressure across the resonating chamber.",
        examNotes:
          "Tymbals + air sacs act like a biological Helmholtz resonator.",
      },
      {
        id: "ci-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.2, -0.7],
        cameraOffset: [1.5, 0.8, -0.6],
        summary:
          "Dorsal heart running above the massive acoustic air chamber.",
        physiologicalFunction:
          "Circulates nutrients and drives hemolymph pressure to unfold adult wings after 17 years underground.",
        examNotes:
          "Inspect via X-Ray opacity slider.",
      },
      {
        id: "ci-digestive-tract",
        meshId: "digestive_tract",
        name: "Filter-Chamber Gut",
        scientificTerm: "Camera Filtratoria",
        region: "Internal",
        position: [0, 0.0, -0.6],
        cameraOffset: [1.5, 0.5, -0.5],
        summary:
          "Specialized looped filter-chamber gut that shunts excess water straight from foregut to hindgut.",
        physiologicalFunction:
          "Concentrates scarce amino acids from ultra-dilute xylem sap without diluting digestive enzymes.",
        examNotes:
          "Filter chambers are an iconic physiological adaptation of sap-sucking Hemiptera.",
      },
      {
        id: "ci-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.16, -0.45],
        cameraOffset: [1.5, 0.3, -0.4],
        summary:
          "Condensed ventral cord coordinating species-specific tymbal song rhythms.",
        physiologicalFunction:
          "Generates exact acoustic pulse patterns that prevent hybridization between co-emerging Magicicada species.",
        examNotes:
          "Females flick their wings in response to conspecific male songs.",
      },
    ],
  },

  {
    id: "aedes-aegypti",
    commonName: "Yellow Fever Mosquito",
    scientificName: "Aedes aegypti",
    category: "Insects",
    accentColor: "#a855f7",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Diptera",
      family: "Culicidae",
      genus: "Aedes",
      species: "A. aegypti",
    },
    metamorphosis: "Holometabolous",
    symmetry: "Bilateral",
    mouthparts: "Piercing-Sucking (6-Stylet Fascicle)",
    wingType: "Scaled Narrow Dipterous Wings + Halteres",
    respiratorySystem: "Tracheae (Adult) / Breathing Siphon (Larva)",
    circulatorySystem: "Open (Dorsal Vessel)",
    skeletonType: "Black-and-White Scaled Cuticle",
    averageLengthMm: "4–7 mm",
    habitat: "Tropical & subtropical urban containers, shaded gardens, and standing freshwater",
    ecologicalRole:
      "Medically critical arbovirus vector (dengue, Zika, chikungunya, yellow fever); males are floral nectar pollinators.",
    diagnosticTraits: [
      "Crisp silvery-white lyre-shaped markings on thorax and white-banded tarsi",
      "Needle-like piercing-sucking proboscis housing 6 surgical stylets inside a flexible labial sheath",
      "Feathery (plumose) antennae in males vs. sparsely haired (pilose) antennae in females",
      "Single pair of narrow scale-fringed wings paired with balancing halteres",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "2–7 days (desiccation-resistant up to 1 yr)",
        description:
          "Laid singly just above the waterline of artificial containers; survives dry spells until flooded.",
      },
      {
        stage: "Aquatic Larva (Wriggler)",
        duration: "5–7 days",
        description:
          "Filter-feeds on aquatic microbes while hanging upside down from the surface via a tail breathing siphon.",
      },
      {
        stage: "Aquatic Pupa (Tumbler)",
        duration: "2 days",
        description:
          "Comma-shaped active non-feeding pupa breathing through dorsal cephalothoracic trumpets.",
      },
      {
        stage: "Adult (Imago)",
        duration: "2–4 weeks",
        description:
          "Only females take vertebrate blood meals (anautogeny) to acquire protein for yolk production.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.5, 2.2, 3.6], target: [0, 0.05, 0] },
      head: { position: [1.3, 0.8, 2.7], target: [0, 0.16, 1.35] },
      thorax: { position: [1.9, 1.3, 1.1], target: [0, 0.22, 0.18] },
      abdomen: { position: [2.2, 1.1, -2.5], target: [0, -0.02, -1.2] },
      dorsal: { position: [0.05, 4.7, 0.1], target: [0, 0, -0.1] },
      ventral: { position: [0.2, -3.7, 1.4], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "mq-head",
        meshId: "head_capsule",
        name: "Globular Head",
        scientificTerm: "Cranium",
        region: "Head",
        position: [0, 0.18, 1.24],
        cameraOffset: [1.0, 0.6, 1.1],
        summary:
          "Small dark head packed with CO₂, thermal, and lactic-acid sensory integration centers.",
        physiologicalFunction:
          "Coordinates multi-modal host tracking (CO₂ plumes at 30 m, body heat and skin volatiles at close range).",
        examNotes:
          "Maxillary palps beside the proboscis hold the CO₂-detecting neurons.",
      },
      {
        id: "mq-eyes",
        meshId: "compound_eyes",
        name: "Wrap-Around Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.24, 0.22, 1.26],
        cameraOffset: [0.9, 0.5, 0.9],
        summary:
          "Kidney-shaped dark compound eyes highly sensitive to high-contrast dark moving silhouettes.",
        physiologicalFunction:
          "Locks visually onto warm-blooded hosts once CO₂ activates host-seeking behavior.",
        examNotes:
          "Aedes aegypti is predominantly a daytime biter (crepuscular peaks at dawn and dusk).",
      },
      {
        id: "mq-antennae",
        meshId: "antennae",
        name: "Plumose / Pilose Antennae",
        scientificTerm: "Antennae & Johnston's Organ",
        region: "Head",
        position: [0.22, 0.34, 1.65],
        cameraOffset: [1.0, 0.5, 1.0],
        summary:
          "Long whorled antennae functioning as both chemical noses and acoustic ears.",
        physiologicalFunction:
          "Male plumose antennae resonate at the female wingbeat frequency (~450–500 Hz) to locate mates in midair.",
        examNotes:
          "Instant sexing key in Culicidae: bushy plumose antennae = male (harmless nectar feeder); sparse pilose = female (blood feeder).",
      },
      {
        id: "mq-proboscis",
        meshId: "mouthparts",
        name: "6-Stylet Piercing Fascicle",
        scientificTerm: "Proboscis (Labium + 6 Stylets)",
        region: "Head",
        position: [0, -0.06, 1.98],
        cameraOffset: [1.1, 0.3, 1.1],
        summary:
          "Elongated needle-like feeding probe containing 2 serrated maxillae, 2 mandibles, a salivary hypopharynx, and a blood-drawing labrum.",
        physiologicalFunction:
          "Labium bends back like a sheath while serrated maxillae saw smoothly into skin, injecting anticoagulant saliva and probing directly into a capillary.",
        examNotes:
          "A mosquito bite is NOT a rigid syringe—the flexible tip bends beneath skin searching for micro-capillaries!",
      },
      {
        id: "mq-thorax",
        meshId: "thorax",
        name: "Lyre-Marked Mesothorax",
        scientificTerm: "Mesothorax (Scutum)",
        region: "Thorax",
        position: [0, 0.24, 0.22],
        cameraOffset: [1.4, 0.9, 1.0],
        summary:
          "Humped dark thorax adorned with silvery-white lyre-shaped scale stripes.",
        physiologicalFunction:
          "Drives high-frequency ~500 Hz wingbeats responsible for the characteristic high-pitched whine.",
        examNotes:
          "The white lyre pattern on the dorsal scutum is the diagnostic mark of Aedes aegypti.",
      },
      {
        id: "mq-wings",
        meshId: "wings",
        name: "Narrow Scale-Veined Wings",
        scientificTerm: "Alae Mesothoracicae",
        region: "Thorax",
        position: [1.0, 0.45, -0.15],
        cameraOffset: [1.5, 1.1, 1.0],
        summary:
          "Single pair of slender transparent wings edged with tiny microscopic scales.",
        physiologicalFunction:
          "Produces both stealthy hovering flight and acoustic harmonic convergence during courtship.",
        examNotes:
          "Suborder Nematocera (mosquitoes, crane flies) are lower Diptera with long slender bodies and multi-segmented antennae.",
      },
      {
        id: "mq-halteres",
        meshId: "halteres",
        name: "Halteres",
        scientificTerm: "Halteres (Modified Hindwings)",
        region: "Thorax",
        position: [0.36, 0.14, -0.32],
        cameraOffset: [1.0, 0.5, -0.2],
        summary:
          "Miniature club-shaped gyroscopic balancers behind the single pair of flight wings.",
        physiologicalFunction:
          "Stabilizes delicate low-speed hovering while landing silently on skin.",
        examNotes:
          "Confirms placement in Order Diptera alongside house flies.",
      },
      {
        id: "mq-legs",
        meshId: "legs",
        name: "White-Banded Stilt Legs",
        scientificTerm: "Pedes (Banded Tarsi)",
        region: "Thorax",
        position: [0.75, -0.58, -0.1],
        cameraOffset: [1.5, 0.3, 1.1],
        summary:
          "Extraordinarily long, gossamer-thin legs ringed with stark white tarsal bands.",
        physiologicalFunction:
          "Distributes weight gently on skin without triggering host mechanoreceptors; rests lightly on water surfaces.",
        examNotes:
          "Conspicuous black-and-white banded legs give Aedes species the nickname 'tiger mosquitoes'.",
      },
      {
        id: "mq-abdomen",
        meshId: "abdomen",
        name: "Distensible Banded Abdomen",
        scientificTerm: "Abdomen",
        region: "Abdomen",
        position: [0, 0.02, -1.25],
        cameraOffset: [1.6, 0.8, -1.2],
        summary:
          "Slender black-and-silver banded abdomen capable of tripling in volume during a blood meal.",
        physiologicalFunction:
          "Pleural stretch receptors signal satiety once ~2–5 µL of blood fills the midgut; excess plasma is excreted immediately.",
        examNotes:
          "Ingested arboviruses must infect the midgut epithelium and migrate to the salivary glands before transmission.",
      },
      {
        id: "mq-spiracles",
        meshId: "spiracles",
        name: "Abdominal Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.24, -0.02, -1.05],
        cameraOffset: [1.1, 0.4, -0.6],
        summary:
          "Fine pleural openings ventilating the adult tracheal system.",
        physiologicalFunction:
          "Replaces the larval aquatic breathing siphon after adult emergence.",
        examNotes:
          "Oiling standing water suffocates mosquito larvae by blocking their surface siphon, not adult spiracles.",
      },
      {
        id: "mq-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.16, -0.8],
        cameraOffset: [1.4, 0.8, -0.6],
        summary:
          "Pulsatile dorsal heart driving hemolymph circulation and innate immune hemocytes.",
        physiologicalFunction:
          "Transports vitellogenin yolk proteins synthesized after a blood meal to developing ovaries.",
        examNotes:
          "Inspect in X-Ray mode.",
      },
      {
        id: "mq-digestive-tract",
        meshId: "digestive_tract",
        name: "Blood-Digesting Midgut",
        scientificTerm: "Mesenteron",
        region: "Internal",
        position: [0, 0.0, -0.7],
        cameraOffset: [1.4, 0.5, -0.5],
        summary:
          "Elastic midgut secreting a protective peritrophic matrix around toxic heme-rich blood.",
        physiologicalFunction:
          "Routes nectar to ventral diverticula (crop) and blood directly into the midgut for egg maturation.",
        examNotes:
          "Crucial barrier in vector competence for dengue and malaria parasites.",
      },
      {
        id: "mq-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.14, -0.55],
        cameraOffset: [1.4, 0.3, -0.4],
        summary:
          "Ventral double cord transmitting abdominal stretch signals to terminate blood feeding.",
        physiologicalFunction:
          "Severing the ventral nerve cord in lab studies causes mosquitoes to feed until they rupture!",
        examNotes:
          "Classic physiological demonstration of negative-feedback stretch receptor control.",
      },
    ],
  },

  {
    id: "lasius-niger",
    commonName: "Black Garden Ant",
    scientificName: "Lasius niger",
    category: "Insects",
    accentColor: "#94a3b8",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Hymenoptera",
      family: "Formicidae",
      genus: "Lasius",
      species: "L. niger",
    },
    metamorphosis: "Holometabolous",
    symmetry: "Bilateral",
    mouthparts: "Chewing (Powerful Mandibles)",
    wingType: "Apterous (Wingless Worker Caste)",
    respiratorySystem: "Tracheal System",
    circulatorySystem: "Open (Dorsal Vessel)",
    skeletonType: "Glossy Sclerotized Chitin Exoskeleton",
    averageLengthMm: "3–5 mm (worker)",
    habitat: "Temperate gardens, meadows, urban pavements, and woodland soils",
    ecologicalRole:
      "Ecosystem engineer aerating soil, dispersing seeds, scavenging, and tending mutualistic aphids for honeydew.",
    diagnosticTraits: [
      "Constricted, node-like waist (petiole) between mesosoma and gaster diagnostic of Formicidae",
      "Geniculate (elbowed) antennae used for trail-pheromone following and trophallaxis",
      "Metapleural glands secreting broad-spectrum antibiotic compounds to sterilize nests",
      "Wingless sterile female worker caste (alates shed wings immediately after nuptial flight)",
    ],
    lifeCycle: [
      {
        stage: "Egg",
        duration: "2–3 weeks",
        description:
          "Tiny translucent eggs tended in climate-controlled subterranean nursery chambers.",
      },
      {
        stage: "Larva",
        duration: "2–3 weeks",
        description:
          "Legless grubs fed regurgitated liquid protein/sugar (trophallaxis) by nurse workers.",
      },
      {
        stage: "Pupa (Silken Cocoon)",
        duration: "2 weeks",
        description:
          "Often mistaken for 'ant eggs'—larvae spin protective papery cocoons during metamorphosis.",
      },
      {
        stage: "Adult Worker",
        duration: "1–3 years (Queen up to 28 yrs!)",
        description:
          "Cooperates in colony foraging, brood care, and nest defense via formic acid sprays.",
      },
    ],
    cameraPresets: {
      whole: { position: [3.2, 2.1, 3.4], target: [0, 0.0, -0.05] },
      head: { position: [1.2, 0.85, 2.5], target: [0, 0.16, 1.32] },
      thorax: { position: [1.8, 1.3, 1.1], target: [0, 0.16, 0.15] },
      abdomen: { position: [2.1, 1.1, -2.4], target: [0, 0.0, -1.15] },
      dorsal: { position: [0.05, 4.4, 0.05], target: [0, 0, -0.1] },
      ventral: { position: [0.2, -3.5, 1.3], target: [0, -0.1, 0] },
    },
    parts: [
      {
        id: "ant-head",
        meshId: "head_capsule",
        name: "Broad Prognathous Head",
        scientificTerm: "Cranium",
        region: "Head",
        position: [0, 0.16, 1.32],
        cameraOffset: [1.1, 0.6, 1.1],
        summary:
          "Wide glossy head housing massive mandibular closer muscles and mushroom-body memory centers.",
        physiologicalFunction:
          "Supports heavy load carrying (up to 20–50× body mass) and rich olfactory learning.",
        examNotes:
          "Ants have the largest brain-to-body ratio among insects, driven by social navigation.",
      },
      {
        id: "ant-eyes",
        meshId: "compound_eyes",
        name: "Compact Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.3, 0.24, 1.34],
        cameraOffset: [0.95, 0.5, 0.9],
        summary:
          "Small dark lateral eyes used for landmark navigation and polarized-sky compass bearings.",
        physiologicalFunction:
          "Combines visual skyline landmarks with internal step-counting (pedometer path integration).",
        examNotes:
          "Desert ants (Cataglyphis) literally count their own footsteps to return straight to the nest!",
      },
      {
        id: "ant-antennae",
        meshId: "antennae",
        name: "Geniculate Antennae",
        scientificTerm: "Antennae Geniculatae",
        region: "Head",
        position: [0.32, 0.3, 1.78],
        cameraOffset: [1.1, 0.6, 1.0],
        summary:
          "Constantly tapping elbowed antennae reading cuticular hydrocarbon colony signatures.",
        physiologicalFunction:
          "Detects nestmates vs. intruders, tracks trail pheromones, and solicits food via antennation.",
        examNotes:
          "Elbowed antennae + petiole waist separate ants instantly from termites (beaded straight antennae + broad waist).",
      },
      {
        id: "ant-mandibles",
        meshId: "mouthparts",
        name: "Serrated Mandibles",
        scientificTerm: "Mandibulae",
        region: "Head",
        position: [0, -0.05, 1.68],
        cameraOffset: [1.0, 0.3, 1.1],
        summary:
          "Powerful toothed pincer jaws acting as multi-purpose hands for digging, brood care, and defense.",
        physiologicalFunction:
          "Grips soil grains, dismembers prey, and delicately relocates fragile eggs without crushing them.",
        examNotes:
          "Ants evolved diverse mandibular toolkits—from leaf-cutting shears to spring-loaded trap-jaws.",
      },
      {
        id: "ant-thorax",
        meshId: "thorax",
        name: "Slender Mesosoma & Petiole",
        scientificTerm: "Mesosoma + Petiolus",
        region: "Thorax",
        position: [0, 0.16, 0.15],
        cameraOffset: [1.4, 0.85, 1.0],
        summary:
          "Slim fused thorax-propodeum followed by a constricted upright waist node (petiole).",
        physiologicalFunction:
          "Petiole gives extreme abdominal articulation for aiming formic acid and navigating narrow soil tunnels.",
        examNotes:
          "Formicinae (like Lasius) have a single-node petiole; Myrmicinae (like fire ants) have a two-node petiole + postpetiole.",
      },
      {
        id: "ant-legs",
        meshId: "legs",
        name: "Cursorial Six Legs",
        scientificTerm: "Pedes Cursorii",
        region: "Thorax",
        position: [0.68, -0.45, 0.05],
        cameraOffset: [1.4, 0.3, 1.1],
        summary:
          "Long nimble running legs with adhesive tarsal arolia and tibial grooming spurs.",
        physiologicalFunction:
          "Climbs vertical stems to tend aphids while maintaining stable alternating tripod gait under heavy loads.",
        examNotes:
          "All 6 legs attach exclusively to the thorax/mesosoma—never the abdomen.",
      },
      {
        id: "ant-abdomen",
        meshId: "abdomen",
        name: "Gaster (Social Stomach)",
        scientificTerm: "Gaster",
        region: "Abdomen",
        position: [0, 0.04, -1.12],
        cameraOffset: [1.6, 0.9, -1.2],
        summary:
          "Bulbous glossy posterior abdomen housing the expandable crop ('social stomach') and venom gland.",
        physiologicalFunction:
          "Stores liquid aphid honeydew to share across the colony via mouth-to-mouth trophallaxis.",
        examNotes:
          "In Formicinae ants, the gaster terminates in a hair-fringed acidopore that sprays formic acid instead of stinging.",
      },
      {
        id: "ant-spiracles",
        meshId: "spiracles",
        name: "Abdominal Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.42, 0.0, -1.05],
        cameraOffset: [1.1, 0.4, -0.6],
        summary:
          "Lateral respiratory pores adapted for low-oxygen subterranean galleries.",
        physiologicalFunction:
          "Efficiently exchanges O₂ and CO₂ inside crowded underground nests.",
        examNotes:
          "Subterranean ants tolerate far higher CO₂ levels than open-air insects.",
      },
      {
        id: "ant-acidopore",
        meshId: "terminal_structure",
        name: "Formic Acidopore",
        scientificTerm: "Acidoporus",
        region: "Abdomen",
        position: [0, 0.0, -1.85],
        cameraOffset: [1.1, 0.5, -1.0],
        summary:
          "Conical, seta-ringed nozzle replacing the stinger in Subfamily Formicinae.",
        physiologicalFunction:
          "Sprays caustic formic acid into wounds bitten by the mandibles and lays chemical trail markers.",
        examNotes:
          "Formic acid takes its very name from Formica (Latin for ant)!",
      },
      {
        id: "ant-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.2, -0.78],
        cameraOffset: [1.4, 0.8, -0.6],
        summary:
          "Dorsal tubular heart pumping hemolymph anteriorly through the narrow petiole waist.",
        physiologicalFunction:
          "Circulates nutrients and antimicrobial peptides across all three tagmata.",
        examNotes:
          "Use X-Ray mode to trace internal vessels squeezing through the petiole.",
      },
      {
        id: "ant-digestive-tract",
        meshId: "digestive_tract",
        name: "Social Crop & Proventriculus",
        scientificTerm: "Ingluvies Socialis",
        region: "Internal",
        position: [0, 0.02, -0.72],
        cameraOffset: [1.4, 0.5, -0.5],
        summary:
          "Distensible 'social stomach' separated from the ant's personal midgut by a one-way proventricular valve.",
        physiologicalFunction:
          "Holds shared liquid food un-digested for colony-wide trophallaxis.",
        examNotes:
          "Key physiological foundation of eusocial nutrient sharing in Formicidae.",
      },
      {
        id: "ant-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.14, -0.55],
        cameraOffset: [1.4, 0.3, -0.4],
        summary:
          "Ventral double nerve chain coordinating complex foraging and colony hygiene.",
        physiologicalFunction:
          "Links thoracic locomotion to chemical trail-following circuits.",
        examNotes:
          "Ant queens live up to 28 years—the longest lifespan of any known insect!",
      },
    ],
  },

  {
    id: "rhombodera-basalis",
    commonName: "Giant Shield Mantis",
    scientificName: "Rhombodera basalis",
    category: "Insects",
    accentColor: "#3f7d20",
    taxonomy: {
      domain: "Eukarya",
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Mantodea",
      family: "Mantidae",
      genus: "Rhombodera",
      species: "R. basalis",
    },
    metamorphosis: "Hemimetabolous",
    symmetry: "Bilateral",
    mouthparts: "Chewing (Predatory Mandibles)",
    wingType: "Broad Leaf-Mimic Tegmina & Hindwings",
    respiratorySystem: "Tracheal System & Spiracles",
    circulatorySystem: "Open (Dorsal Vessel)",
    skeletonType: "Broad Leaf-Flanged Exoskeleton",
    averageLengthMm: "80–100 mm",
    habitat: "Southeast Asian tropical rainforest canopies (Malaysia, Java, Borneo)",
    ecologicalRole:
      "Large arboreal canopy ambush predator famous for extreme foliar mimicry via a diamond-shaped thoracic shield.",
    diagnosticTraits: [
      "Massively expanded diamond-shaped lateral flange on the pronotum ('hooded shield') breaking up the insect's silhouette",
      "Triangular 180°-rotating head with binocular depth perception and dark pseudopupils",
      "Heavily spined raptorial forelegs capable of subduing large beetles, cicadas, and small frogs",
      "Vibrant deimatic threat display flashing dark purple/crimson inner fore-coxae when cornered",
    ],
    lifeCycle: [
      {
        stage: "Ootheca (Egg Case)",
        duration: "5–7 weeks",
        description:
          "Spongy golden-tan foam egg case attached beneath rainforest branches containing 150–250 eggs.",
      },
      {
        stage: "Nymph (Instars 1–8)",
        duration: "3–4 months",
        description:
          "Thoracic shield widens progressively with each molt until adult wings unfurl.",
      },
      {
        stage: "Adult (Imago)",
        duration: "6–10 months",
        description:
          "Solitary sit-and-wait canopy hunter swaying rhythmically to mimic breeze-blown tropical leaves.",
      },
    ],
    cameraPresets: {
      whole: { position: [4.1, 2.5, 4.0], target: [0, 0.25, 0.1] },
      head: { position: [1.3, 1.3, 3.0], target: [0, 0.74, 1.48] },
      thorax: { position: [2.0, 1.6, 1.9], target: [0, 0.48, 0.84] },
      abdomen: { position: [2.5, 1.2, -2.6], target: [0, 0.0, -1.2] },
      dorsal: { position: [0.05, 5.4, 0.2], target: [0, 0.1, 0.1] },
      ventral: { position: [0.2, -4.0, 1.6], target: [0, 0, 0] },
    },
    parts: [
      {
        id: "rb-head",
        meshId: "head_capsule",
        name: "Triangular Swiveling Head",
        scientificTerm: "Cranium (Mantodea)",
        region: "Head",
        position: [0, 0.74, 1.48],
        cameraOffset: [1.1, 0.6, 1.2],
        summary:
          "Agile triangular cranium balanced atop the elongated prothorax for 180° prey surveillance.",
        physiologicalFunction:
          "Tracks approaching insect prey silently without alerting predators to body movement.",
        examNotes:
          "Featured in comparative insect anatomical illustration (Rhombodera basalis) for its extreme pronotal morphology.",
      },
      {
        id: "rb-eyes",
        meshId: "compound_eyes",
        name: "Stereoscopic Compound Eyes",
        scientificTerm: "Oculi Compositi",
        region: "Head",
        position: [0.26, 0.82, 1.5],
        cameraOffset: [0.95, 0.5, 0.95],
        summary:
          "Widely spaced binocular compound eyes giving true 3D strike-distance perception.",
        physiologicalFunction:
          "Computes exact spatial range before launching the 60-millisecond foreleg strike.",
        examNotes:
          "Dark pseudopupil spot appears to stare straight at the observer from any viewing angle.",
      },
      {
        id: "rb-antennae",
        meshId: "antennae",
        name: "Filiform Antennae",
        scientificTerm: "Antennae Filiformes",
        region: "Head",
        position: [0.24, 0.96, 1.92],
        cameraOffset: [1.1, 0.6, 1.1],
        summary:
          "Long slender thread-like antennae detecting air currents and mate pheromones.",
        physiologicalFunction:
          "Male antennae are longer and densely packed with pheromone receptors to find solitary females.",
        examNotes:
          "Mantodea belong to Superorder Dictyoptera alongside cockroaches and termites.",
      },
      {
        id: "rb-mouthparts",
        meshId: "mouthparts",
        name: "Chewing Mandibles",
        scientificTerm: "Mandibulae",
        region: "Head",
        position: [0, 0.46, 1.56],
        cameraOffset: [1.0, 0.25, 1.1],
        summary:
          "Razor-sharp transverse chewing jaws tucked beneath the triangular vertex.",
        physiologicalFunction:
          "Slices rapidly through thick beetle cuticles and soft insect prey.",
        examNotes:
          "Retains the ancestral mandibulate groundplan despite hyper-specialized forelegs.",
      },
      {
        id: "rb-shield-pronotum",
        meshId: "thorax",
        name: "Expanded Thoracic Shield (Pronotum)",
        scientificTerm: "Pronotum Rhomboideum",
        region: "Thorax",
        position: [0, 0.48, 0.84],
        cameraOffset: [1.5, 1.1, 1.3],
        summary:
          "Broad, flattened diamond-shaped pronotal flange ('shield') that gives Genus Rhombodera its name.",
        physiologicalFunction:
          "Disrupts body outline into a realistic tropical leaf blade and enlarges the silhouette during threat displays.",
        examNotes:
          "The Greek root 'Rhombodera' literally translates to 'diamond-neck'—diagnostic of Giant Shield Mantises.",
      },
      {
        id: "rb-legs",
        meshId: "legs",
        name: "Spined Raptorial Forelegs & Walking Limbs",
        scientificTerm: "Pedes Raptoriales",
        region: "Thorax",
        position: [0.32, 0.24, 1.5],
        cameraOffset: [1.5, 0.5, 1.4],
        summary:
          "Enlarged spiked raptorial forelegs folding beneath the shield, plus four slender leaf-gripping walking legs.",
        physiologicalFunction:
          "Interlocking femoral and tibial spines clamp struggling prey tightly like a spring-loaded trap.",
        examNotes:
          "Inner fore-coxae display bright warning coloration flashed suddenly at avian predators.",
      },
      {
        id: "rb-wings",
        meshId: "wings",
        name: "Leaf-Veined Tegmina",
        scientificTerm: "Tegmina & Alae",
        region: "Thorax",
        position: [0.42, 0.34, -0.45],
        cameraOffset: [1.8, 1.1, 0.7],
        summary:
          "Broad emerald leathery forewings embossed with leaf-like reticulated venation.",
        physiologicalFunction:
          "Completes canopy leaf camouflage at rest and unfolds suddenly in defensive displays.",
        examNotes:
          "Tegmina cover delicate pleated membranous hindwings folded flat against the abdomen.",
      },
      {
        id: "rb-abdomen",
        meshId: "abdomen",
        name: "Segmented Leaf-Shaped Abdomen",
        scientificTerm: "Abdomen",
        region: "Abdomen",
        position: [0, 0.02, -1.2],
        cameraOffset: [1.8, 0.9, -1.2],
        summary:
          "Flattened foliage-green abdomen housing digestive organs and foamy ootheca glands.",
        physiologicalFunction:
          "Houses respiratory tracheae and reproductive organs; females have 6 visible sternites, males have 8.",
        examNotes:
          "Rhythmic side-to-side swaying enhances crypsis by mimicking windblown foliage.",
      },
      {
        id: "rb-spiracles",
        meshId: "spiracles",
        name: "Pleural Spiracles",
        scientificTerm: "Spiracula",
        region: "Abdomen",
        position: [0.36, -0.02, -1.05],
        cameraOffset: [1.2, 0.4, -0.6],
        summary:
          "Paired lateral respiratory pores along the abdominal pleura.",
        physiologicalFunction:
          "Supplies oxygen directly to flight and ambush musculature via internal tracheae.",
        examNotes:
          "Valved openings conserve moisture in warm canopy microclimates.",
      },
      {
        id: "rb-dorsal-vessel",
        meshId: "dorsal_vessel",
        name: "Dorsal Vessel",
        scientificTerm: "Vas Dorsale",
        region: "Internal",
        position: [0, 0.18, -0.8],
        cameraOffset: [1.6, 0.9, -0.6],
        summary:
          "Contractile dorsal heart circulating hemolymph anteriorly through the elongated shielded thorax.",
        physiologicalFunction:
          "Distributes nutrients and sustains hydrostatic pressure during molts.",
        examNotes:
          "Slide X-Ray opacity down to peer beneath the diamond shield and tegmina.",
      },
      {
        id: "rb-digestive-tract",
        meshId: "digestive_tract",
        name: "Predatory Alimentary Canal",
        scientificTerm: "Canalis Alimentarius",
        region: "Internal",
        position: [0, 0.0, -0.65],
        cameraOffset: [1.6, 0.6, -0.5],
        summary:
          "Distensible foregut crop and muscular proventriculus built for large insect meals.",
        physiologicalFunction:
          "Digests protein-rich insect tissues efficiently between infrequent ambush captures.",
        examNotes:
          "Carnivorous insects exhibit shorter, straighter guts than plant-eating orthopterans.",
      },
      {
        id: "rb-nerve-cord",
        meshId: "ventral_nerve_cord",
        name: "Ventral Nerve Cord",
        scientificTerm: "Systema Nervosum Ventrale",
        region: "Internal",
        position: [0, -0.15, -0.5],
        cameraOffset: [1.6, 0.3, -0.4],
        summary:
          "Double solid ventral nerve cord linking thoracic strike ganglia to the brain.",
        physiologicalFunction:
          "Executes ultra-fast predatory reflexes while the subesophageal ganglion regulates motor inhibition.",
        examNotes:
          "Classic arthropod ventral nervous architecture.",
      },
    ],
  },
];
