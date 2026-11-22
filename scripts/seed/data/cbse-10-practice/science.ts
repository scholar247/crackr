import { q, type PracticePack } from './types';

const S = 'science-class-10';

export const SCIENCE: PracticePack[] = [
  // ─────────────────────────── Life Processes ───────────────────────────
  {
    subject: S,
    chapter: 'Life Processes',
    topic: 'What are Life Processes?',
    note: {
      title: 'What are Life Processes? Class 10 Science Notes',
      summary: 'The basic processes that keep living things alive — nutrition, respiration, transportation and excretion — and why they need energy.',
      body: `## What are life processes?

Life processes are the **maintenance functions** that living organisms carry out all the time — even when they seem to be doing nothing — to stay alive.

### Why they are needed
- Living things are highly organised; the structures inside cells break down over time and must be **repaired and maintained**.
- Repair and maintenance need **energy**, which comes from food.
- Molecular movement inside the body is a key sign of life — viruses show no such movement outside a host cell, which is why it is debated whether they are "alive".

### The four basic life processes
| Process | What it does |
|---|---|
| **Nutrition** | Takes in food (a source of energy and raw material) |
| **Respiration** | Breaks down food to release energy |
| **Transportation** | Carries food, oxygen and wastes around the body |
| **Excretion** | Removes harmful waste products |

### Key points
- Food is converted into energy by **oxidation** reactions.
- In single-celled organisms the whole surface is in contact with the environment; multicellular organisms need **specialised tissues** for each process.
- Most organisms use **carbon-based** molecules as food.`,
    },
    mcqs: [
      q('Which of the following is NOT one of the basic life processes?', ['Nutrition', 'Respiration', 'Reproduction', 'Excretion'], 2, 'The four basic maintenance processes are nutrition, respiration, transportation and excretion. Reproduction is not needed to keep an individual alive.', 'EASY'),
      q('Why do living organisms need energy even when they are at rest?', ['To grow taller', 'To maintain and repair body structures', 'To produce more food', 'To change their colour'], 1, 'Structures in living bodies break down constantly and must be repaired — maintenance needs energy even during sleep.', 'EASY'),
      q('The process by which food is broken down inside cells to release energy is called:', ['Nutrition', 'Respiration', 'Transpiration', 'Excretion'], 1, 'Respiration is the oxidation of food in cells to release energy.', 'EASY'),
      q('Which life process removes harmful by-products from the body?', ['Transportation', 'Nutrition', 'Excretion', 'Respiration'], 2, 'Excretion is the removal of harmful metabolic wastes.', 'EASY'),
      q('Why do multicellular organisms need specialised tissues for life processes?', ['Their cells are too small', 'All their cells are not in direct contact with the environment', 'They do not need oxygen', 'They cannot make food'], 1, 'In large organisms most cells are far from the surface, so diffusion alone is not enough; specialised tissues are needed.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Life Processes',
    topic: 'Nutrition (Life Processes)',
    note: {
      title: 'Nutrition in Living Organisms: Class 10 Science Notes',
      summary: 'Autotrophic and heterotrophic nutrition, photosynthesis, nutrition in Amoeba and the human digestive system — explained simply.',
      body: `## Nutrition

### Autotrophic nutrition
Green plants make their own food by **photosynthesis**:

> 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O (in sunlight, with chlorophyll)

Steps:
1. Light energy is absorbed by **chlorophyll**.
2. Light energy is converted to chemical energy and **water splits** into hydrogen and oxygen.
3. **Carbon dioxide is reduced** to carbohydrates.

- Gases are exchanged through **stomata**; guard cells open and close them.
- Extra glucose is stored as **starch**.

### Heterotrophic nutrition
Organisms depend on others for food:
- **Saprotrophic** — fungi break down food outside the body and absorb it.
- **Parasitic** — Cuscuta (amarbel), ticks, lice, tapeworms.
- **Holozoic** — food is taken in whole and digested inside (humans, Amoeba).

### Nutrition in Amoeba
Amoeba engulfs food using finger-like **pseudopodia**, forming a **food vacuole** where it is digested.

### Human digestive system
| Part | What happens |
|---|---|
| Mouth | Salivary amylase breaks **starch into sugar** |
| Stomach | HCl (acidic medium), **pepsin** (proteins), mucus (protects the lining) |
| Small intestine | Bile emulsifies fats; pancreatic and intestinal juices complete digestion |
| Villi | Increase surface area for **absorption** |
| Large intestine | Absorbs water; the rest is egested through the anus |`,
    },
    mcqs: [
      q('Which pigment absorbs light energy during photosynthesis?', ['Haemoglobin', 'Chlorophyll', 'Melanin', 'Carotene only'], 1, 'Chlorophyll in chloroplasts absorbs light energy for photosynthesis.', 'EASY'),
      q('The tiny pores on leaves through which gases are exchanged are called:', ['Lenticels', 'Stomata', 'Villi', 'Alveoli'], 1, 'Stomata are pores on leaves; guard cells control their opening and closing.', 'EASY'),
      q('Cuscuta (amarbel) shows which type of nutrition?', ['Autotrophic', 'Saprotrophic', 'Parasitic', 'Holozoic'], 2, 'Cuscuta is a parasitic plant that takes nutrition from its host.', 'EASY'),
      q('Which enzyme in saliva breaks down starch?', ['Pepsin', 'Lipase', 'Salivary amylase', 'Trypsin'], 2, 'Salivary amylase converts starch into a simple sugar.', 'EASY'),
      q('What is the role of hydrochloric acid in the stomach?', ['Digests fats', 'Creates an acidic medium for pepsin to act', 'Absorbs water', 'Emulsifies fats'], 1, 'HCl makes the medium acidic, which is needed for pepsin to digest proteins.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Life Processes',
    topic: 'Respiration (Life Processes)',
    note: {
      title: 'Respiration: Aerobic, Anaerobic and the Human Respiratory System',
      summary: 'How glucose is broken down with and without oxygen, where energy is stored as ATP, and how the human respiratory system works.',
      body: `## Respiration

Respiration releases energy by breaking down food (glucose).

### Pathways of glucose breakdown
1. **Glycolysis** — in the cytoplasm, glucose (6-carbon) → **pyruvate** (3-carbon).
2. Then, depending on oxygen:

| Condition | Where | Products |
|---|---|---|
| No oxygen (yeast) | Cytoplasm | Ethanol + CO₂ + energy |
| Lack of oxygen (our muscles) | Cytoplasm | **Lactic acid** + energy → cramps |
| Oxygen present (aerobic) | **Mitochondria** | CO₂ + water + much more energy |

- The energy released is stored as **ATP** (adenosine triphosphate) — the energy currency of the cell.

### Human respiratory system
Air path: **nostrils → pharynx → larynx → trachea → bronchi → bronchioles → alveoli**
- Hairs and mucus in the nose filter air.
- **Rings of cartilage** keep the trachea from collapsing.
- **Alveoli** are balloon-like sacs with a huge surface area and many blood capillaries for gas exchange.
- **Haemoglobin** in red blood cells carries oxygen; CO₂ is carried mostly dissolved in blood.

### Why aquatic animals breathe faster
Oxygen dissolved in water is much less than in air, so fish breathe faster than land animals.`,
    },
    mcqs: [
      q('In which part of the cell is glucose first broken down into pyruvate?', ['Mitochondria', 'Nucleus', 'Cytoplasm', 'Chloroplast'], 2, 'Glycolysis — glucose to pyruvate — takes place in the cytoplasm.', 'EASY'),
      q('Anaerobic respiration in yeast produces:', ['Lactic acid and energy', 'Ethanol, carbon dioxide and energy', 'Carbon dioxide, water and energy', 'Oxygen and glucose'], 1, 'Yeast ferments pyruvate into ethanol and carbon dioxide without oxygen.', 'EASY'),
      q('Muscle cramps after heavy exercise are caused by the build-up of:', ['Ethanol', 'Lactic acid', 'Glucose', 'Urea'], 1, 'Lack of oxygen in muscles converts pyruvate into lactic acid, causing cramps.', 'EASY'),
      q('The energy released during respiration is stored in the form of:', ['Glucose', 'ATP', 'Starch', 'Fat'], 1, 'ATP is the energy currency of the cell.', 'EASY'),
      q('Why do the walls of the trachea have rings of cartilage?', ['To produce mucus', 'To prevent the air passage from collapsing', 'To exchange gases', 'To filter dust'], 1, 'The cartilage rings keep the trachea open even when there is little air in it.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Life Processes',
    topic: 'Transportation (Life Processes)',
    note: {
      title: 'Transportation in Humans and Plants: Class 10 Science Notes',
      summary: 'The human heart, double circulation, blood vessels, lymph, and how xylem and phloem move water and food in plants.',
      body: `## Transportation

### In human beings
**Blood** carries food, oxygen, CO₂ and wastes. It has plasma, RBCs, WBCs and platelets.

**The heart** has **four chambers** — two atria (upper) and two ventricles (lower).
- Right side: receives deoxygenated blood and sends it to the lungs.
- Left side: receives oxygenated blood from the lungs and pumps it to the body.
- **Valves** prevent backflow.

**Double circulation** — blood passes through the heart **twice** in each cycle, keeping oxygenated and deoxygenated blood separate. This gives birds and mammals an efficient oxygen supply (they need energy to keep a constant body temperature).

| Vessel | Carries blood |
|---|---|
| Arteries | Away from the heart (thick, elastic walls) |
| Veins | Back to the heart (valves) |
| Capillaries | Exchange of materials with cells |

- **Platelets** help blood clot at a wound.
- **Lymph** carries digested and absorbed fat and drains excess fluid back into the blood.

### In plants
- **Xylem** — water and minerals from roots to leaves. **Transpiration** (loss of water from leaves) creates a suction pull.
- **Phloem** — **translocation** of food (sucrose) from leaves to other parts, using energy from ATP.`,
    },
    mcqs: [
      q('How many chambers does the human heart have?', ['Two', 'Three', 'Four', 'Five'], 2, 'The human heart has two atria and two ventricles — four chambers.', 'EASY'),
      q('Blood vessels that carry blood away from the heart are called:', ['Veins', 'Arteries', 'Capillaries', 'Lymph vessels'], 1, 'Arteries carry blood away from the heart to the body.', 'EASY'),
      q('Which tissue transports water and minerals in plants?', ['Phloem', 'Xylem', 'Cambium', 'Epidermis'], 1, 'Xylem carries water and minerals from roots upward.', 'EASY'),
      q('The transport of food from leaves to other parts of a plant is called:', ['Transpiration', 'Translocation', 'Diffusion', 'Osmosis'], 1, 'Translocation is the transport of food through phloem.', 'EASY'),
      q('In double circulation, blood passes through the heart:', ['Once in each cycle', 'Twice in each cycle', 'Three times in each cycle', 'Only during exercise'], 1, 'Blood goes through the heart twice per cycle — once to the lungs and once to the body.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Life Processes',
    topic: 'Excretion (Life Processes)',
    note: {
      title: 'Excretion in Humans and Plants: Class 10 Science Notes',
      summary: 'The human excretory system, nephrons and urine formation, dialysis, and how plants get rid of wastes.',
      body: `## Excretion

Excretion is the removal of harmful **nitrogenous wastes** (like urea) produced by metabolism.

### Human excretory system
**Kidneys → ureters → urinary bladder → urethra**

- Each kidney has millions of filtration units called **nephrons**.
- In the nephron, blood is filtered in the **glomerulus** (a cluster of capillaries) inside **Bowman's capsule**.
- Useful substances — glucose, amino acids, salts and much of the water — are **reabsorbed** in the tubule.
- The remaining fluid is **urine**, which is stored in the urinary bladder.
- The amount of water reabsorbed depends on how much excess water the body has.

### Artificial kidney (haemodialysis)
When kidneys fail, a dialysis machine filters nitrogenous wastes from the blood. Unlike a real kidney, it does **not** reabsorb useful substances.

### Excretion in plants
- Extra **oxygen** (from photosynthesis) and **water** (transpiration) are released.
- Some wastes are stored in **leaves that fall off**, or in old xylem.
- Others are stored as **resins and gums**, or excreted into the soil.`,
    },
    mcqs: [
      q('The basic filtration unit of the kidney is the:', ['Neuron', 'Nephron', 'Alveolus', 'Villus'], 1, 'Nephrons are the filtering units of the kidneys.', 'EASY'),
      q('Urine is carried from the kidneys to the urinary bladder by the:', ['Urethra', 'Ureters', 'Renal artery', 'Bronchi'], 1, 'Ureters connect the kidneys to the urinary bladder.', 'EASY'),
      q('Which substance is the main nitrogenous waste removed in human urine?', ['Glucose', 'Urea', 'Starch', 'Amino acids'], 1, 'Urea is the main nitrogenous waste in human urine.', 'EASY'),
      q('Which of these is reabsorbed in the nephron tubule?', ['Urea only', 'Glucose and amino acids', 'Only salts', 'Nothing is reabsorbed'], 1, 'Useful substances such as glucose, amino acids, salts and water are reabsorbed.', 'MEDIUM'),
      q('How do plants get rid of some wastes?', ['By storing them in leaves that fall off', 'Through nephrons', 'By sweating', 'Through lungs'], 0, 'Plants store some wastes in leaves that later fall off, and others as resins and gums.', 'EASY'),
    ],
  },

  // ─────────────────────── Light: Reflection and Refraction ───────────────────────
  {
    subject: S,
    chapter: 'Light: Reflection and Refraction',
    topic: 'Reflection of Light',
    note: {
      title: 'Reflection of Light: Laws and Plane Mirrors — Class 10 Notes',
      summary: 'The two laws of reflection and the image formed by a plane mirror.',
      body: `## Reflection of light

When light falls on a polished surface such as a mirror, it bounces back. This is **reflection**.

### Laws of reflection
1. The **angle of incidence equals the angle of reflection** (∠i = ∠r).
2. The incident ray, the reflected ray and the **normal** at the point of incidence all lie in **the same plane**.

These laws hold for every reflecting surface — plane or curved.

### Image formed by a plane mirror
- **Virtual and erect** (cannot be caught on a screen)
- **Same size** as the object
- As far **behind** the mirror as the object is in front
- **Laterally inverted** — left appears as right

### Terms
- **Incident ray** — the ray falling on the mirror
- **Normal** — the line perpendicular to the surface at the point of incidence
- **Angle of incidence** — between the incident ray and the normal`,
    },
    mcqs: [
      q('According to the laws of reflection, the angle of incidence is:', ['Greater than the angle of reflection', 'Equal to the angle of reflection', 'Less than the angle of reflection', 'Always 90°'], 1, 'The first law of reflection: ∠i = ∠r.', 'EASY'),
      q('The incident ray, reflected ray and normal:', ['Lie in different planes', 'Lie in the same plane', 'Are always parallel', 'Meet at the centre of curvature'], 1, 'The second law of reflection says they all lie in the same plane.', 'EASY'),
      q('The image formed by a plane mirror is:', ['Real and inverted', 'Virtual and erect', 'Real and erect', 'Virtual and inverted'], 1, 'A plane mirror forms a virtual, erect image of the same size.', 'EASY'),
      q('If a ray strikes a mirror at an angle of incidence of 30°, the angle of reflection is:', ['60°', '30°', '90°', '15°'], 1, 'Angle of reflection equals angle of incidence, so it is 30°.', 'EASY'),
      q('A person stands 2 m in front of a plane mirror. How far is the image from the person?', ['2 m', '4 m', '1 m', '3 m'], 1, 'The image is 2 m behind the mirror, so it is 2 + 2 = 4 m from the person.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Light: Reflection and Refraction',
    topic: 'Spherical Mirrors',
    note: {
      title: 'Spherical Mirrors: Concave and Convex Mirrors, Mirror Formula',
      summary: 'Concave and convex mirrors, important terms, image formation, sign convention, the mirror formula and magnification.',
      body: `## Spherical mirrors

| Concave mirror | Convex mirror |
|---|---|
| Reflecting surface curved **inwards** | Reflecting surface curved **outwards** |
| Converging | Diverging |
| Real or virtual images | Always virtual, erect, diminished |

### Important terms
- **Pole (P)** — centre of the mirror's surface
- **Centre of curvature (C)** and **radius of curvature (R)**
- **Principal focus (F)** and **focal length (f)**
- **R = 2f**

### Image by a concave mirror
- Object between **P and F** → virtual, erect, magnified (shaving mirror)
- Object **beyond C** → real, inverted, diminished
- Object **at F** → image at infinity (torch reflector)

### Sign convention (New Cartesian)
- Distances are measured from the **pole**.
- Distances along the incident light are **positive**; against it, **negative**.
- Object distance **u** is usually negative.

### Formulas
- **Mirror formula:** 1/v + 1/u = 1/f
- **Magnification:** m = h′/h = −v/u

### Uses
- Concave: torches, headlights, shaving mirrors, dentists, solar furnaces
- Convex: **rear-view mirrors** — erect image and a wider field of view`,
    },
    mcqs: [
      q('The relation between focal length (f) and radius of curvature (R) of a spherical mirror is:', ['R = f', 'R = 2f', 'f = 2R', 'R = f/2'], 1, 'For spherical mirrors of small aperture, R = 2f.', 'EASY'),
      q('Which mirror is used as a rear-view mirror in vehicles?', ['Concave', 'Plane', 'Convex', 'Cylindrical'], 2, 'A convex mirror gives an erect image and a wider field of view.', 'EASY'),
      q('A concave mirror forms a virtual, erect and magnified image when the object is placed:', ['At C', 'Beyond C', 'Between P and F', 'At F'], 2, 'Only an object between the pole and focus gives a virtual, erect, magnified image.', 'MEDIUM'),
      q('The mirror formula is:', ['1/v − 1/u = 1/f', '1/v + 1/u = 1/f', 'v + u = f', 'm = v/u'], 1, 'For mirrors: 1/v + 1/u = 1/f.', 'EASY'),
      q('A concave mirror has a focal length of 15 cm. Its radius of curvature is:', ['7.5 cm', '15 cm', '30 cm', '45 cm'], 2, 'R = 2f = 2 × 15 = 30 cm.', 'EASY'),
    ],
  },
  {
    subject: S,
    chapter: 'Light: Reflection and Refraction',
    topic: 'Refraction of Light',
    note: {
      title: 'Refraction of Light, Lenses and Power: Class 10 Notes',
      summary: 'Laws of refraction, refractive index, convex and concave lenses, the lens formula, magnification and power.',
      body: `## Refraction of light

Light bends when it passes from one medium to another because its **speed changes**.

### Laws of refraction
1. The incident ray, refracted ray and normal lie in the same plane.
2. **Snell's law:** sin i / sin r = constant (the refractive index of the second medium relative to the first).

- Light bends **towards the normal** entering a denser medium and **away** from it entering a rarer medium.
- Through a **glass slab**, the emergent ray is parallel to the incident ray but **laterally displaced**.

### Refractive index
n = speed of light in vacuum / speed of light in the medium

Examples: water 1.33, crown glass 1.52, diamond 2.42.

### Lenses
| Convex lens | Concave lens |
|---|---|
| Converging | Diverging |
| Focal length **positive** | Focal length **negative** |
| Real or virtual images | Always virtual, erect, diminished |

- A ray through the **optical centre** passes undeviated.

### Formulas
- **Lens formula:** 1/v − 1/u = 1/f
- **Magnification:** m = h′/h = v/u
- **Power:** P = 1/f (f in metres); unit **dioptre (D)**
- Lenses in contact: P = P₁ + P₂ + …`,
    },
    mcqs: [
      q('When light goes from air into glass, it bends:', ['Away from the normal', 'Towards the normal', 'Along the surface', 'Does not bend'], 1, 'Light slows down in a denser medium and bends towards the normal.', 'EASY'),
      q('The SI unit of the power of a lens is:', ['Metre', 'Dioptre', 'Watt', 'Joule'], 1, 'Power is measured in dioptres (D).', 'EASY'),
      q('The power of a lens of focal length 0.5 m is:', ['+0.5 D', '+2 D', '−2 D', '+5 D'], 1, 'P = 1/f = 1/0.5 = +2 D (positive for a convex lens).', 'MEDIUM'),
      q('The lens formula is:', ['1/v + 1/u = 1/f', '1/v − 1/u = 1/f', 'v − u = f', 'P = f'], 1, 'For lenses: 1/v − 1/u = 1/f.', 'EASY'),
      q('The refractive index of a medium is the ratio of:', ['Speed of light in the medium to speed in vacuum', 'Speed of light in vacuum to speed in the medium', 'Angle of refraction to angle of incidence', 'Focal length to power'], 1, 'n = c / v, where c is the speed of light in vacuum.', 'MEDIUM'),
    ],
  },

  // ─────────────────────── Chemical Reactions and Equations ───────────────────────
  {
    subject: S,
    chapter: 'Chemical Reactions and Equations',
    topic: 'Chemical Equations',
    note: {
      title: 'Chemical Equations: Writing and Balancing — Class 10 Notes',
      summary: 'How to write word and skeletal equations, show physical states, and balance a chemical equation step by step.',
      body: `## Chemical equations

A chemical equation represents a reaction using symbols and formulae.

### Signs that a reaction has happened
- Change in **state**, **colour** or **temperature**
- **Evolution of a gas**
- Formation of a **precipitate**

### Writing equations
- **Word equation:** Magnesium + Oxygen → Magnesium oxide
- **Skeletal equation:** Mg + O₂ → MgO (not balanced)
- Reactants on the **left**, products on the **right**, joined by an arrow.
- Physical states: **(s)** solid, **(l)** liquid, **(g)** gas, **(aq)** aqueous solution.

### Balancing
The **law of conservation of mass**: mass is neither created nor destroyed, so the number of atoms of each element must be the **same on both sides**.

Example:
- Skeletal: Fe + H₂O → Fe₃O₄ + H₂
- Balanced: **3Fe + 4H₂O → Fe₃O₄ + 4H₂**

Tip: balance the compound with the most atoms first, change only the **coefficients** (never the formulae), and check every element at the end.`,
    },
    mcqs: [
      q('Balancing a chemical equation is based on the law of:', ['Constant proportions', 'Conservation of mass', 'Multiple proportions', 'Gravitation'], 1, 'Mass is conserved, so atoms of each element must be equal on both sides.', 'EASY'),
      q('The symbol (aq) in a chemical equation means the substance is:', ['A solid', 'A gas', 'Dissolved in water', 'A liquid metal'], 2, '(aq) means an aqueous solution — dissolved in water.', 'EASY'),
      q('Which of these is a balanced equation?', ['Mg + O₂ → MgO', '2Mg + O₂ → 2MgO', 'Mg + 2O₂ → MgO', 'Mg + O₂ → 2MgO'], 1, '2Mg + O₂ → 2MgO has 2 Mg and 2 O atoms on each side.', 'MEDIUM'),
      q('In the balanced equation 3Fe + 4H₂O → Fe₃O₄ + 4H₂, the coefficient of H₂ is:', ['2', '3', '4', '1'], 2, 'Balancing hydrogen (8 atoms on each side) needs 4H₂.', 'MEDIUM'),
      q('Which of the following does NOT indicate a chemical reaction?', ['Evolution of a gas', 'Change in colour', 'Formation of a precipitate', 'Change in shape of a wire when bent'], 3, 'Bending a wire is a physical change; no new substance forms.', 'EASY'),
    ],
  },
  {
    subject: S,
    chapter: 'Chemical Reactions and Equations',
    topic: 'Types of Chemical Reactions',
    note: {
      title: 'Types of Chemical Reactions: Class 10 Science Notes',
      summary: 'Combination, decomposition, displacement, double displacement and redox reactions with examples.',
      body: `## Types of chemical reactions

| Type | What happens | Example |
|---|---|---|
| **Combination** | Two or more substances → one product | CaO + H₂O → Ca(OH)₂ (slaked lime) |
| **Decomposition** | One substance → simpler products | CaCO₃ → CaO + CO₂ (heat) |
| **Displacement** | A more reactive element displaces a less reactive one | Fe + CuSO₄ → FeSO₄ + Cu |
| **Double displacement** | Ions are exchanged | Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl |
| **Redox** | Oxidation and reduction together | CuO + H₂ → Cu + H₂O |

### Decomposition — by the energy used
- **Thermal** (heat): limestone → quicklime + CO₂
- **Electrolytic** (electricity): water → hydrogen + oxygen (**2 : 1** by volume)
- **Photolytic** (light): 2AgCl → 2Ag + Cl₂ (silver chloride turns grey) — used in black-and-white photography

### Exothermic and endothermic
- **Exothermic** — releases heat (respiration, burning, CaO + water).
- **Endothermic** — absorbs heat (most decomposition reactions).

### Oxidation and reduction
- **Oxidation:** gain of oxygen or loss of hydrogen.
- **Reduction:** loss of oxygen or gain of hydrogen.
- A **precipitate** is an insoluble solid formed in a reaction (e.g. white BaSO₄).`,
    },
    mcqs: [
      q('The reaction CaO + H₂O → Ca(OH)₂ is an example of:', ['Decomposition', 'Combination', 'Displacement', 'Double displacement'], 1, 'Two reactants combine to form a single product.', 'EASY'),
      q('When an iron nail is placed in copper sulphate solution, the blue colour fades because:', ['Copper displaces iron', 'Iron displaces copper', 'Iron dissolves only', 'A gas is evolved'], 1, 'Iron is more reactive than copper, so it displaces copper from CuSO₄ forming green FeSO₄.', 'MEDIUM'),
      q('In the electrolysis of water, hydrogen and oxygen are obtained in the volume ratio:', ['1 : 1', '1 : 2', '2 : 1', '3 : 1'], 2, 'Water (H₂O) gives hydrogen and oxygen in a 2 : 1 ratio by volume.', 'MEDIUM'),
      q('The white precipitate formed when sodium sulphate reacts with barium chloride is:', ['NaCl', 'BaSO₄', 'BaCl₂', 'Na₂SO₄'], 1, 'Barium sulphate is insoluble and forms a white precipitate.', 'EASY'),
      q('In CuO + H₂ → Cu + H₂O, the substance that gets oxidised is:', ['CuO', 'H₂', 'Cu', 'H₂O'], 1, 'Hydrogen gains oxygen (forms water), so it is oxidised; CuO is reduced.', 'HARD'),
    ],
  },
  {
    subject: S,
    chapter: 'Chemical Reactions and Equations',
    topic: 'Effects of Oxidation Reactions in Everyday Life',
    note: {
      title: 'Corrosion and Rancidity: Oxidation in Everyday Life',
      summary: 'Why iron rusts, how corrosion is prevented, and why fats and oils turn rancid — with ways to stop it.',
      body: `## Effects of oxidation in everyday life

### Corrosion
When a metal is attacked by substances around it (moisture, air, acids), it **corrodes**.
- **Rusting of iron** — iron reacts with **oxygen and moisture** to form reddish-brown rust (hydrated iron(III) oxide).
- Silver turns **black** and copper gets a **green** coating — also corrosion.

**Prevention**
- Painting, oiling or greasing
- **Galvanising** — coating iron with zinc
- Chrome plating and alloying (e.g. stainless steel)

Corrosion damages cars, bridges, iron railings and ships, so it is a serious economic problem.

### Rancidity
When fats and oils are **oxidised**, they become rancid — their **smell and taste change**.

**Prevention**
- Adding **antioxidants** to food
- Storing food in **airtight** containers
- Flushing chip packets with **nitrogen** (an unreactive gas)
- Keeping food away from light and in the refrigerator`,
    },
    mcqs: [
      q('Rusting of iron requires:', ['Only air', 'Only water', 'Both air (oxygen) and moisture', 'Only heat'], 2, 'Iron rusts only when both oxygen and moisture are present.', 'EASY'),
      q('Galvanisation is the process of coating iron with:', ['Copper', 'Zinc', 'Tin', 'Silver'], 1, 'A zinc coating protects iron from rusting.', 'EASY'),
      q('Chips packets are often filled with which gas to prevent rancidity?', ['Oxygen', 'Hydrogen', 'Nitrogen', 'Carbon dioxide'], 2, 'Nitrogen is unreactive and prevents oxidation of the fats in chips.', 'EASY'),
      q('Rancidity is caused by:', ['Reduction of fats', 'Oxidation of fats and oils', 'Evaporation of water', 'Melting of fats'], 1, 'Oxidised fats and oils change in smell and taste.', 'EASY'),
      q('The green coating that forms on copper articles is an example of:', ['Rancidity', 'Corrosion', 'Galvanisation', 'Decomposition'], 1, 'Copper reacts with moist carbon dioxide in air, forming a green coating — corrosion.', 'MEDIUM'),
    ],
  },

  // ─────────────────────────── Electricity ───────────────────────────
  {
    subject: S,
    chapter: 'Electricity',
    topic: 'Electric Current and Circuit',
    note: {
      title: 'Electric Current and Circuit: Class 10 Science Notes',
      summary: 'What electric current is, its SI unit, how it is measured, and what a closed circuit is.',
      body: `## Electric current and circuit

**Electric current** is the rate of flow of electric charge:

> **I = Q / t**

- SI unit of charge: **coulomb (C)**. One coulomb is the charge of about **6 × 10¹⁸ electrons**.
- SI unit of current: **ampere (A)**. 1 A = 1 C/s.
- Smaller units: milliampere (1 mA = 10⁻³ A), microampere (1 µA = 10⁻⁶ A).

### Measuring current
An **ammeter** measures current and is always connected **in series** in a circuit.

### Electric circuit
A continuous, closed path for current. A **switch (key)** opens or closes it.

### Direction of current
- **Conventional current** flows from the positive to the negative terminal.
- **Electrons** flow in the opposite direction (negative to positive), because current was defined before electrons were discovered.`,
    },
    mcqs: [
      q('Electric current is defined as:', ['Charge × time', 'Rate of flow of charge', 'Work per unit charge', 'Resistance × voltage'], 1, 'I = Q/t — the charge flowing per unit time.', 'EASY'),
      q('The SI unit of electric current is:', ['Volt', 'Ohm', 'Ampere', 'Coulomb'], 2, 'Current is measured in amperes.', 'EASY'),
      q('An ammeter is connected in a circuit:', ['In parallel', 'In series', 'Across the battery only', 'It is not used in circuits'], 1, 'An ammeter must be in series to measure the current through the circuit.', 'EASY'),
      q('A charge of 10 C flows through a wire in 5 s. The current is:', ['50 A', '2 A', '0.5 A', '15 A'], 1, 'I = Q/t = 10/5 = 2 A.', 'MEDIUM'),
      q('One coulomb is the charge carried by approximately:', ['6 × 10¹⁸ electrons', '1.6 × 10⁻¹⁹ electrons', '6 × 10²³ electrons', '100 electrons'], 0, 'About 6 × 10¹⁸ electrons together carry one coulomb of charge.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Electricity',
    topic: 'Electric Potential and Potential Difference',
    note: {
      title: 'Electric Potential and Potential Difference: Class 10 Notes',
      summary: 'Potential difference as work done per unit charge, the volt, and how a voltmeter is used.',
      body: `## Electric potential and potential difference

Charges flow in a conductor only when there is a **potential difference** across it — just as water flows only when there is a difference in level.

### Definition
The potential difference between two points is the **work done to move a unit charge** from one point to the other:

> **V = W / Q**

- SI unit: **volt (V)**. **1 V = 1 J/C** — 1 joule of work moves 1 coulomb of charge.
- A cell or battery maintains a potential difference using chemical reactions.

### Measuring potential difference
A **voltmeter** measures potential difference and is connected **in parallel** across the points.

### Worked example
Work done to move 2 C of charge across a potential difference of 12 V:
W = V × Q = 12 × 2 = **24 J**`,
    },
    mcqs: [
      q('Potential difference is defined as:', ['Charge per unit time', 'Work done per unit charge', 'Current per unit resistance', 'Power per unit time'], 1, 'V = W/Q — work done to move a unit charge.', 'EASY'),
      q('1 volt is equal to:', ['1 joule per second', '1 joule per coulomb', '1 coulomb per second', '1 ampere per ohm'], 1, '1 V = 1 J/C.', 'EASY'),
      q('A voltmeter is connected:', ['In series', 'In parallel across the component', 'Only with the ammeter', 'Before the switch'], 1, 'A voltmeter is always connected in parallel across the points.', 'EASY'),
      q('How much work is done in moving a charge of 2 C across a potential difference of 12 V?', ['6 J', '14 J', '24 J', '10 J'], 2, 'W = VQ = 12 × 2 = 24 J.', 'MEDIUM'),
      q('What maintains the potential difference in a simple circuit?', ['The wire', 'The switch', 'The cell or battery', 'The ammeter'], 2, 'A cell uses chemical reactions to maintain a potential difference across its terminals.', 'EASY'),
    ],
  },
  {
    subject: S,
    chapter: 'Electricity',
    topic: 'Circuit Diagram',
    note: {
      title: 'Circuit Diagrams and Symbols: Class 10 Science Notes',
      summary: 'Standard symbols used in electric circuit diagrams and how to read a simple circuit.',
      body: `## Circuit diagrams

A circuit diagram shows how the components of a circuit are connected, using **standard symbols**.

### Common symbols
| Component | Symbol idea |
|---|---|
| Electric **cell** | A long thin line (positive) and a short thick line (negative) |
| **Battery** | Two or more cells joined together |
| **Plug key / switch** | Open (off) or closed (on) |
| **Wire joint** | A dot where wires join |
| **Wires crossing** without joining | Lines crossing with no dot |
| **Bulb** | A circle with a cross or filament |
| **Resistor** | A rectangle (or zig-zag) |
| **Rheostat** | A resistor with an arrow — variable resistance |
| **Ammeter** | Circle with **A**, in series |
| **Voltmeter** | Circle with **V**, in parallel |

### Reading a circuit
- Follow the path from the positive terminal of the cell, through each component, back to the negative terminal.
- A circuit works only when the key is **closed**, making a complete loop.`,
    },
    mcqs: [
      q('In the symbol of an electric cell, the longer line represents the:', ['Negative terminal', 'Positive terminal', 'Switch', 'Resistor'], 1, 'The longer thin line is the positive terminal.', 'EASY'),
      q('A rheostat is used in a circuit to:', ['Measure current', 'Measure potential difference', 'Vary the resistance', 'Store charge'], 2, 'A rheostat is a variable resistor that changes the current.', 'EASY'),
      q('Two or more cells connected together form a:', ['Resistor', 'Battery', 'Rheostat', 'Fuse'], 1, 'A combination of cells is called a battery.', 'EASY'),
      q('Which instrument has the symbol of a circle with the letter V?', ['Ammeter', 'Voltmeter', 'Galvanometer', 'Rheostat'], 1, 'A circle with V represents a voltmeter.', 'EASY'),
      q('A current flows in a circuit only when the key is:', ['Open', 'Closed', 'Removed', 'Connected in parallel'], 1, 'A closed key completes the circuit so current can flow.', 'EASY'),
    ],
  },
  {
    subject: S,
    chapter: 'Electricity',
    topic: "Ohm's Law (Class 10)",
    note: {
      title: "Ohm's Law and Resistance: Class 10 Science Notes",
      summary: "Ohm's law, resistance and its unit, the V–I graph, and the use of a rheostat.",
      body: `## Ohm's law

At a **constant temperature**, the current through a metallic conductor is **directly proportional** to the potential difference across its ends:

> **V ∝ I, so V = IR**

- **R** is the **resistance** of the conductor — its opposition to the flow of current.
- SI unit of resistance: **ohm (Ω)**. 1 Ω = 1 V / 1 A.

### V–I graph
For a conductor that obeys Ohm's law, the graph of V against I is a **straight line through the origin**. Its slope gives the resistance.

### Consequences
- For a given voltage, **more resistance → less current** (I = V/R).
- If the potential difference is doubled, the current doubles (R constant).

### Rheostat
A component used to **change the resistance** in a circuit, and so control the current.

### Example
A bulb draws 0.5 A from a 220 V supply. R = V/I = 220/0.5 = **440 Ω**.`,
    },
    mcqs: [
      q("Ohm's law is valid only when the conductor's ____ remains constant.", ['Length', 'Temperature', 'Colour', 'Mass'], 1, "Ohm's law holds at constant temperature.", 'EASY'),
      q('The SI unit of resistance is:', ['Volt', 'Ampere', 'Ohm', 'Watt'], 2, 'Resistance is measured in ohms (Ω).', 'EASY'),
      q('A potential difference of 12 V produces a current of 3 A in a wire. Its resistance is:', ['36 Ω', '4 Ω', '15 Ω', '0.25 Ω'], 1, 'R = V/I = 12/3 = 4 Ω.', 'EASY'),
      q('The V–I graph for a conductor obeying Ohm\'s law is:', ['A curve', 'A straight line through the origin', 'A horizontal line', 'A vertical line'], 1, 'V is directly proportional to I, giving a straight line through the origin.', 'MEDIUM'),
      q('If the potential difference across a resistor is doubled, the current through it:', ['Halves', 'Doubles', 'Stays the same', 'Becomes four times'], 1, 'I = V/R; with R constant, doubling V doubles I.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Electricity',
    topic: 'Factors on which the Resistance of a Conductor Depends',
    note: {
      title: 'Factors Affecting Resistance and Resistivity: Class 10 Notes',
      summary: 'How length, area of cross-section and material affect resistance, and what resistivity means.',
      body: `## Factors on which resistance depends

The resistance of a conductor depends on:
1. **Length (l)** — resistance is **directly proportional** to length.
2. **Area of cross-section (A)** — resistance is **inversely proportional** to area.
3. **Nature of the material.**
4. **Temperature** (resistance of metals increases with temperature).

> **R = ρ l / A**

### Resistivity (ρ)
- A property of the **material**, not of its shape or size.
- SI unit: **ohm metre (Ω m)**.
- **Metals and alloys** have low resistivity (good conductors).
- **Alloys** (like **nichrome**) have higher resistivity than pure metals and do not oxidise easily at high temperature — used in **heating elements**.
- Copper and aluminium are used for **transmission wires** because of their low resistivity.

### Quick results
- Double the length → resistance **doubles**.
- Double the area (thicker wire) → resistance **halves**.`,
    },
    mcqs: [
      q('The resistance of a conductor is directly proportional to its:', ['Area of cross-section', 'Length', 'Resistivity only', 'Temperature only'], 1, 'R = ρl/A, so R is proportional to length.', 'EASY'),
      q('The SI unit of resistivity is:', ['Ohm', 'Ohm metre', 'Ohm per metre', 'Volt metre'], 1, 'Resistivity is measured in ohm metre (Ω m).', 'EASY'),
      q('If the length of a wire is doubled (area unchanged), its resistance becomes:', ['Half', 'Double', 'Four times', 'Unchanged'], 1, 'R is directly proportional to length.', 'MEDIUM'),
      q('Which material is used for the heating element of an electric iron?', ['Copper', 'Nichrome', 'Aluminium', 'Silver'], 1, 'Nichrome, an alloy, has high resistivity and does not oxidise easily when hot.', 'EASY'),
      q('Resistivity of a material depends on:', ['Its length', 'Its area of cross-section', 'The nature of the material', 'The current through it'], 2, 'Resistivity is a property of the material itself (and its temperature).', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Electricity',
    topic: 'Resistance of a System of Resistors',
    note: {
      title: 'Resistors in Series and Parallel: Class 10 Science Notes',
      summary: 'Equivalent resistance of resistors in series and in parallel, and why household circuits use parallel connections.',
      body: `## Resistance of a system of resistors

### Resistors in series
- Connected end to end; the **same current** flows through each.
- The potential differences add up: V = V₁ + V₂ + V₃

> **Rs = R₁ + R₂ + R₃**

The equivalent resistance is **more** than the largest individual resistance.

### Resistors in parallel
- Connected between the same two points; the **same potential difference** across each.
- The currents add up: I = I₁ + I₂ + I₃

> **1/Rp = 1/R₁ + 1/R₂ + 1/R₃**

The equivalent resistance is **less** than the smallest individual resistance.

### Why homes use parallel circuits
- Each appliance gets the **full supply voltage**.
- Each can be switched **on or off independently**.
- If one appliance fails, the others keep working.
- In series, if one bulb fuses, the whole circuit breaks.

### Example
Two 6 Ω resistors: in series → 12 Ω; in parallel → 3 Ω.`,
    },
    mcqs: [
      q('Three resistors of 2 Ω, 3 Ω and 5 Ω are connected in series. The equivalent resistance is:', ['10 Ω', '1 Ω', '30 Ω', '0.97 Ω'], 0, 'Rs = 2 + 3 + 5 = 10 Ω.', 'EASY'),
      q('Two 6 Ω resistors are connected in parallel. The equivalent resistance is:', ['12 Ω', '6 Ω', '3 Ω', '36 Ω'], 2, '1/Rp = 1/6 + 1/6 = 1/3, so Rp = 3 Ω.', 'MEDIUM'),
      q('In a series circuit, which quantity is the same through every resistor?', ['Potential difference', 'Current', 'Power', 'Resistance'], 1, 'In series, the same current flows through each resistor.', 'EASY'),
      q('Household appliances are connected in parallel because:', ['It increases the total resistance', 'Each appliance gets the full voltage and can work independently', 'It saves wire', 'Current is the same in each'], 1, 'Parallel connection gives each appliance the full supply voltage and independent control.', 'EASY'),
      q('The equivalent resistance of resistors in parallel is:', ['More than the largest resistance', 'Less than the smallest resistance', 'Equal to the sum', 'Equal to the average'], 1, 'Adding paths in parallel always lowers the total resistance below the smallest one.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Electricity',
    topic: 'Heating Effect of Electric Current',
    note: {
      title: "Heating Effect of Electric Current and Joule's Law",
      summary: "Joule's law of heating and its practical uses — electric iron, heater, bulb filament and the fuse.",
      body: `## Heating effect of electric current

When current flows through a resistor, part of the electrical energy is converted into **heat**.

### Joule's law of heating
> **H = I² R t**

Heat produced is:
- proportional to the **square of the current**,
- proportional to the **resistance**,
- proportional to the **time** for which current flows.

### Practical applications
- **Electric iron, toaster, oven, kettle, room heater** — use high-resistance heating elements (nichrome).
- **Electric bulb** — the filament is made of **tungsten** (melting point **3380 °C**) so it glows without melting. Bulbs are filled with unreactive gases like **nitrogen and argon** to make the filament last longer.
- **Electric fuse** — a wire of low melting point connected **in series**. If too much current flows, it **melts and breaks the circuit**, protecting appliances.

### Unwanted heating
In computers, motors and fans the heating effect wastes energy, so they need cooling.`,
    },
    mcqs: [
      q("According to Joule's law, the heat produced in a resistor is:", ['H = IRt', 'H = I²Rt', 'H = VR/t', 'H = I/Rt'], 1, 'H = I²Rt.', 'EASY'),
      q('The filament of an electric bulb is made of tungsten because it has a:', ['Low melting point', 'High melting point', 'Low resistance', 'Magnetic property'], 1, 'Tungsten melts at 3380 °C, so it can glow white-hot without melting.', 'EASY'),
      q('An electric fuse works on the principle of:', ['Magnetic effect of current', 'Heating effect of current', 'Chemical effect of current', 'Electromagnetic induction'], 1, 'The fuse wire melts when excess current heats it.', 'EASY'),
      q('If the current through a resistor is doubled, the heat produced in the same time becomes:', ['Double', 'Half', 'Four times', 'Unchanged'], 2, 'H ∝ I², so doubling I makes H four times.', 'MEDIUM'),
      q('A fuse is connected in a circuit:', ['In parallel with the appliance', 'In series with the live wire', 'Across the earth wire', 'Not connected at all'], 1, 'A fuse must be in series so that melting it breaks the circuit.', 'MEDIUM'),
    ],
  },
  {
    subject: S,
    chapter: 'Electricity',
    topic: 'Electric Power (Class 10)',
    note: {
      title: 'Electric Power and Electrical Energy: Class 10 Notes',
      summary: 'Electric power, its formulas and units, and the commercial unit of energy — the kilowatt-hour.',
      body: `## Electric power

**Power** is the rate at which electrical energy is used:

> **P = VI = I²R = V²/R**

- SI unit: **watt (W)**. 1 W = 1 V × 1 A.
- 1 kilowatt (kW) = 1000 W.

### Commercial unit of energy
Electricity bills use the **kilowatt-hour (kWh)**, often called a **"unit"**:

> **1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J**

### Worked example
A 100 W bulb used for 10 hours:
Energy = 100 W × 10 h = 1000 Wh = **1 kWh** (1 unit).

### Rating of appliances
A bulb marked **"220 V, 60 W"** uses 60 J of energy every second when connected to 220 V.

Resistance of this bulb: R = V²/P = 220 × 220 / 60 ≈ **807 Ω**.`,
    },
    mcqs: [
      q('The SI unit of electric power is:', ['Joule', 'Watt', 'Kilowatt-hour', 'Volt'], 1, 'Power is measured in watts.', 'EASY'),
      q('1 kWh is equal to:', ['3.6 × 10³ J', '3.6 × 10⁶ J', '1000 J', '3600 J'], 1, '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.', 'MEDIUM'),
      q('Which of these is NOT a correct formula for electric power?', ['P = VI', 'P = I²R', 'P = V²/R', 'P = IR'], 3, 'IR equals V (potential difference), not power.', 'MEDIUM'),
      q('An electric heater of 1000 W is used for 2 hours. The energy used is:', ['2 kWh', '500 kWh', '0.5 kWh', '2000 kWh'], 0, 'Energy = 1 kW × 2 h = 2 kWh.', 'EASY'),
      q('A bulb draws 0.5 A from a 220 V supply. Its power is:', ['440 W', '110 W', '220.5 W', '0.0023 W'], 1, 'P = VI = 220 × 0.5 = 110 W.', 'EASY'),
    ],
  },

  // ─────────────────────── Magnetic Effects (chapter-level) ───────────────────────
  {
    subject: S,
    chapter: 'Magnetic Effects of Electric Current',
    note: {
      title: 'Magnetic Effects of Electric Current: Class 10 Science Notes',
      summary: 'Magnetic field lines, the field around a current-carrying wire and solenoid, the force on a conductor, and domestic circuits.',
      body: `## Magnetic effects of electric current

### Magnetic field and field lines
- A **compass needle** is a small bar magnet; it points north–south.
- **Field lines** leave the **north pole** and enter the **south pole** outside a magnet.
- Field lines **never intersect**; where they are crowded, the field is **stronger**.

### Field due to a current-carrying conductor
- **Oersted (1820)** showed that a current deflects a compass needle — electricity and magnetism are linked.
- **Straight wire:** field lines are **concentric circles**. Direction by the **right-hand thumb rule** (thumb along current, fingers curl along field).
- **Solenoid:** a long coil behaves like a **bar magnet**; the field inside is strong and uniform. A soft-iron core makes an **electromagnet**.

### Force on a current-carrying conductor
- A conductor in a magnetic field experiences a force — greatest when the current is **perpendicular** to the field.
- Direction by **Fleming's left-hand rule**: forefinger → field, middle finger → current, thumb → motion (force).
- Used in **electric motors** and loudspeakers.

### Domestic electric circuits
- **Live wire** (red, ~220 V), **neutral** (black), **earth** (green).
- The **earth wire** protects users from shocks from metal-bodied appliances.
- **Fuses and MCBs** protect against **overloading** and **short circuits**.`,
    },
    mcqs: [
      q('Magnetic field lines outside a bar magnet go from:', ['South pole to north pole', 'North pole to south pole', 'The centre outwards', 'They do not have a direction'], 1, 'Outside a magnet, field lines leave the north pole and enter the south pole.', 'EASY'),
      q('Who first showed that an electric current produces a magnetic field?', ['Faraday', 'Oersted', 'Ohm', 'Fleming'], 1, 'Hans Christian Oersted observed the deflection of a compass needle in 1820.', 'EASY'),
      q("Fleming's left-hand rule is used to find the direction of:", ['Induced current', 'Force on a current-carrying conductor in a magnetic field', 'Magnetic field of a magnet', 'Electric potential'], 1, 'The thumb gives the direction of force (motion) on the conductor.', 'MEDIUM'),
      q('The colour of insulation on the earth wire in domestic wiring is:', ['Red', 'Black', 'Green', 'Blue'], 2, 'Live is red, neutral is black and earth is green (as given in NCERT).', 'EASY'),
      q('The potential difference between the live and neutral wires in Indian homes is about:', ['110 V', '220 V', '440 V', '12 V'], 1, 'Domestic supply in India is about 220 V.', 'EASY'),
    ],
  },
];
