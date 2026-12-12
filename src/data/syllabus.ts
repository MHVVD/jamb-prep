import type { SyllabusTopic } from '../types';
import { ACCOUNTS_OUTLINE, COMMERCE_OUTLINE } from './questions-commerce-accounts';
import { CRS_OUTLINE, IRS_OUTLINE } from './questions-crs-irs';
import { AGRIC_OUTLINE, GEOGRAPHY_OUTLINE } from './questions-geo-agric';
import { CIVIC_OUTLINE, HISTORY_OUTLINE } from './questions-history-civic';

/**
 * Topic outline organised after the sections of the JAMB UTME syllabus (IBASS).
 * Only section / topic / subtopic headings are bundled. Detailed learning objectives
 * are NOT invented here – an administrator can import the official syllabus
 * (with objectives) from the IBASS portal through Admin → Import syllabus.
 */
type Outline = [section: string, topics: [topic: string, subtopics: string[]][]][];

export const SUBJECTS = [
  'Use of English',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Economics',
  'Government',
  'Literature in English',
  'Geography',
  'Commerce',
  'Principles of Accounts',
  'Christian Religious Studies',
  'Islamic Studies',
  'Agricultural Science',
  'History',
  'Civic Education'
];

export const ENGLISH = 'Use of English';

const OUTLINES: Record<string, Outline> = {
  'Use of English': [
    ['Comprehension and Summary', [
      ['Comprehension', ['Description', 'Narration', 'Exposition', 'Argumentation/Persuasion']],
      ['Cloze Test', ['Contextual vocabulary', 'Grammatical completion']],
      ['Summary', ['Main ideas', 'Supporting details']]
    ]],
    ['Lexis and Structure', [
      ['Synonyms', ['Words nearest in meaning']],
      ['Antonyms', ['Words opposite in meaning']],
      ['Clause and Sentence Patterns', ['Word order', 'Clauses']],
      ['Word Classes and Their Functions', ['Nouns', 'Pronouns', 'Verbs', 'Adjectives', 'Adverbs', 'Prepositions', 'Conjunctions']],
      ['Mood, Tense, Aspect, Number, Agreement/Concord', ['Concord', 'Tense', 'Conditionals']],
      ['Degree (Comparison)', ['Comparative', 'Superlative']],
      ['Question Tags', ['Positive and negative tags']],
      ['Punctuation and Spelling', ['Spelling', 'Punctuation']],
      ['Ordinary Usage, Figurative Usage and Idiomatic Expressions', ['Idioms', 'Figurative usage', 'Collocation']]
    ]],
    ['Oral Forms', [
      ['Vowels', ['Monophthongs', 'Diphthongs']],
      ['Consonants', ['Single consonants', 'Consonant clusters']],
      ['Rhymes', ['Words that rhyme']],
      ['Word Stress', ['Monosyllabic and polysyllabic words']],
      ['Emphatic Stress/Intonation', ['Emphatic stress']]
    ]]
  ],
  Mathematics: [
    ['Number and Numeration', [
      ['Number Bases', ['Conversion between bases', 'Operations in bases']],
      ['Fractions, Decimals, Approximations and Percentages', ['Percentage', 'Simple interest', 'Approximation']],
      ['Indices, Logarithms and Surds', ['Laws of indices', 'Logarithms', 'Surds']],
      ['Sets', ['Venn diagrams', 'Set operations']]
    ]],
    ['Algebra', [
      ['Polynomials', ['Factorisation', 'Quadratic equations']],
      ['Variation', ['Direct', 'Inverse', 'Joint', 'Partial']],
      ['Inequalities', ['Linear inequalities', 'Quadratic inequalities']],
      ['Progression', ['Arithmetic progression', 'Geometric progression']],
      ['Binary Operations', ['Properties', 'Identity and inverse']],
      ['Matrices and Determinants', ['Operations', 'Determinants', 'Inverse']]
    ]],
    ['Geometry and Trigonometry', [
      ['Euclidean Geometry', ['Angles', 'Polygons', 'Circles']],
      ['Mensuration', ['Lengths and areas', 'Volumes']],
      ['Loci', ['Locus of points']],
      ['Coordinate Geometry', ['Gradient', 'Distance and midpoint', 'Equation of a line']],
      ['Trigonometry', ['Trigonometric ratios', 'Angles of elevation and depression']]
    ]],
    ['Calculus', [
      ['Differentiation', ['Derivatives of polynomials', 'Rules of differentiation']],
      ['Application of Differentiation', ['Rate of change', 'Maxima and minima']],
      ['Integration', ['Indefinite integrals', 'Definite integrals']]
    ]],
    ['Statistics', [
      ['Representation of Data', ['Frequency tables', 'Charts']],
      ['Measures of Location', ['Mean', 'Median', 'Mode']],
      ['Measures of Dispersion', ['Range', 'Variance', 'Standard deviation']],
      ['Permutation and Combination', ['Arrangements', 'Selections']],
      ['Probability', ['Simple probability', 'Combined events']]
    ]]
  ],
  Physics: [
    ['Mechanics', [
      ['Measurements and Units', ['Fundamental and derived quantities', 'Dimensions']],
      ['Scalars and Vectors', ['Scalar and vector quantities', 'Resolution of vectors']],
      ['Motion', ['Equations of motion', 'Projectiles', 'Newton\'s laws']],
      ['Gravitational Field', ['Newton\'s law of gravitation', 'Acceleration due to gravity']],
      ['Equilibrium of Forces', ['Moments', 'Conditions of equilibrium']],
      ['Work, Energy and Power', ['Kinetic and potential energy', 'Power']],
      ['Friction', ['Static and dynamic friction']],
      ['Simple Machines', ['Mechanical advantage', 'Velocity ratio', 'Efficiency']],
      ['Elasticity', ['Hooke\'s law', 'Young\'s modulus']],
      ['Pressure', ['Atmospheric pressure', 'Pressure in liquids']],
      ['Liquids at Rest', ['Density', 'Archimedes\' principle', 'Flotation']]
    ]],
    ['Heat', [
      ['Temperature and Its Measurement', ['Temperature scales', 'Thermometers']],
      ['Thermal Expansion', ['Linear expansivity', 'Expansion of liquids']],
      ['Gas Laws', ['Boyle\'s law', 'Charles\' law', 'General gas law']],
      ['Quantity of Heat', ['Specific heat capacity']],
      ['Change of State', ['Latent heat']],
      ['Heat Transfer', ['Conduction', 'Convection', 'Radiation']]
    ]],
    ['Waves and Optics', [
      ['Waves', ['Wave properties', 'Wave equation']],
      ['Propagation of Sound Waves', ['Echoes', 'Speed of sound']],
      ['Reflection of Light at Plane and Curved Surfaces', ['Plane mirrors', 'Curved mirrors']],
      ['Refraction of Light Through Plane and Curved Surfaces', ['Refractive index', 'Lenses']],
      ['Optical Instruments', ['Microscope', 'Telescope', 'Camera']],
      ['Electromagnetic Spectrum', ['Types of radiation']]
    ]],
    ['Electricity and Magnetism', [
      ['Electrostatics', ['Charges', 'Coulomb\'s law']],
      ['Capacitors', ['Capacitance', 'Combination of capacitors']],
      ['Current Electricity', ['Ohm\'s law', 'Resistors in series and parallel']],
      ['Electrical Energy and Power', ['Power', 'Cost of electricity']],
      ['Magnets and Magnetic Fields', ['Magnetic properties']],
      ['Electromagnetic Induction', ['Faraday\'s and Lenz\'s laws', 'Transformers']]
    ]],
    ['Modern Physics', [
      ['Elementary Modern Physics', ['Radioactivity', 'Photoelectric effect']],
      ['Introductory Electronics', ['Semiconductors', 'Diodes']]
    ]]
  ],
  Chemistry: [
    ['General Chemistry', [
      ['Separation of Mixtures and Purification of Chemical Substances', ['Filtration', 'Distillation', 'Chromatography']],
      ['Chemical Combination', ['Laws of chemical combination', 'Mole concept']],
      ['Kinetic Theory of Matter and Gas Laws', ['Boyle\'s law', 'Charles\' law', 'Molar volume']],
      ['Atomic Structure and Bonding', ['Atomic structure', 'Electronic configuration', 'Chemical bonding']],
      ['Air', ['Composition of air']],
      ['Water', ['Hardness of water', 'Water treatment']],
      ['Solubility', ['Solubility curves']],
      ['Environmental Pollution', ['Air pollution', 'Water pollution']],
      ['Acids, Bases and Salts', ['pH', 'Neutralisation', 'Salts']],
      ['Oxidation and Reduction', ['Oxidation numbers', 'Redox reactions']],
      ['Electrolysis', ['Electrolysis of solutions', 'Faraday\'s laws']],
      ['Energy Changes', ['Exothermic and endothermic reactions']],
      ['Rates of Chemical Reaction', ['Factors affecting rate', 'Catalysts']],
      ['Chemical Equilibria', ['Le Chatelier\'s principle']]
    ]],
    ['Inorganic Chemistry', [
      ['Non-metals and Their Compounds', ['Hydrogen', 'Oxygen', 'Nitrogen', 'Sulphur', 'Chlorine']],
      ['Metals and Their Compounds', ['Extraction of metals', 'Properties of metals']]
    ]],
    ['Organic Chemistry', [
      ['Organic Compounds', ['Alkanes', 'Alkenes', 'Alkanols', 'Functional groups']]
    ]]
  ],
  Biology: [
    ['Variety of Organisms', [
      ['Living Organisms', ['Characteristics of living things', 'Cell structure and functions', 'Levels of organisation']],
      ['Classification of Organisms', ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia']]
    ]],
    ['Form and Functions', [
      ['Nutrition', ['Photosynthesis', 'Food substances', 'Digestion']],
      ['Transport', ['Blood and circulation', 'Transport in plants']],
      ['Respiration', ['Aerobic respiration', 'Anaerobic respiration']],
      ['Excretion', ['Kidney', 'Excretion in plants']],
      ['Support and Movement', ['Skeleton', 'Joints']],
      ['Reproduction', ['Reproduction in plants', 'Reproduction in mammals']],
      ['Coordination', ['Nervous system', 'Hormones']]
    ]],
    ['Ecology', [
      ['Ecological Interactions', ['Food chains', 'Symbiotic relationships']],
      ['Pollution and Conservation', ['Pollution', 'Conservation of resources']]
    ]],
    ['Heredity and Variation', [
      ['Variation in Population', ['Continuous and discontinuous variation']],
      ['Heredity', ['Mendel\'s laws', 'Sex determination', 'Blood groups']]
    ]],
    ['Evolution', [
      ['Evolution', ['Theories of evolution', 'Evidence of evolution']]
    ]]
  ],
  Economics: [
    ['Basic Concepts', [
      ['Economics as a Science', ['Scarcity, choice and opportunity cost']],
      ['Economic Systems', ['Capitalism', 'Socialism', 'Mixed economy']],
      ['Theory of Demand', ['Law of demand', 'Elasticity of demand']],
      ['Theory of Supply', ['Law of supply', 'Elasticity of supply']],
      ['Theory of Price Determination', ['Equilibrium price', 'Price control']],
      ['Theory of Production', ['Factors of production', 'Law of diminishing returns']],
      ['Theory of Costs and Revenue', ['Fixed and variable costs', 'Revenue concepts']],
      ['Market Structures', ['Perfect competition', 'Monopoly']]
    ]],
    ['Macroeconomics', [
      ['National Income', ['GDP', 'GNP', 'Measurement']],
      ['Money and Inflation', ['Functions of money', 'Inflation']],
      ['Financial Institutions', ['Central bank', 'Commercial banks']],
      ['Public Finance', ['Taxation', 'Budget']],
      ['Population', ['Population theories', 'Optimum population']],
      ['International Trade', ['Comparative advantage', 'Balance of payments']],
      ['International Economic Organizations', ['ECOWAS', 'IMF', 'World Bank']],
      ['Business Organizations', ['Sole proprietorship', 'Partnership', 'Joint-stock companies']]
    ]]
  ],
  Government: [
    ['Elements of Government', [
      ['Basic Concepts in Government', ['Power', 'Authority', 'Legitimacy', 'Sovereignty']],
      ['Forms of Government', ['Monarchy', 'Democracy', 'Oligarchy']],
      ['Structures of Governance', ['Unitary', 'Federal', 'Confederal']],
      ['Systems of Governance', ['Presidential', 'Parliamentary']],
      ['Constitution', ['Types of constitution', 'Sources']],
      ['Principles of Democratic Government', ['Rule of law', 'Separation of powers']],
      ['Electoral Process', ['Franchise', 'Electoral systems']],
      ['Political Parties and Pressure Groups', ['Political parties', 'Pressure groups']],
      ['Public Administration', ['Civil service', 'Public corporations']]
    ]],
    ['Political Development in Nigeria', [
      ['Colonial Administration in Nigeria', ['Indirect rule', 'Amalgamation']],
      ['Constitutional Development in Nigeria', ['Pre-independence constitutions', 'Post-independence constitutions']],
      ['Military Rule in Nigeria', ['Coups', 'Military governments']],
      ['Local Government in Nigeria', ['Local government reforms']]
    ]],
    ['Foreign Policy and International Relations', [
      ['Nigeria\'s Foreign Policy', ['Principles', 'Africa as centrepiece']],
      ['International Organizations', ['UN', 'AU', 'ECOWAS', 'Commonwealth', 'OPEC']]
    ]]
  ],
  'Literature in English': [
    ['General Literary Principles', [
      ['Literary Terms and Devices', ['Figures of speech', 'Sound devices']],
      ['Drama', ['Types of drama', 'Dramatic techniques']],
      ['Prose', ['Narrative techniques', 'Types of prose']],
      ['Poetry', ['Types of poetry', 'Poetic devices']]
    ]],
    ['Literary Appreciation', [
      ['Literary Appreciation', ['Unseen passages', 'Unseen poems']]
    ]]
  ]
};

Object.assign(OUTLINES, {
  'Geography': GEOGRAPHY_OUTLINE,
  'Commerce': COMMERCE_OUTLINE,
  'Principles of Accounts': ACCOUNTS_OUTLINE,
  'Christian Religious Studies': CRS_OUTLINE,
  'Islamic Studies': IRS_OUTLINE,
  'Agricultural Science': AGRIC_OUTLINE,
  'History': HISTORY_OUTLINE,
  'Civic Education': CIVIC_OUTLINE
});

export function builtInSyllabus(): SyllabusTopic[] {
  const out: SyllabusTopic[] = [];
  for (const [subject, sections] of Object.entries(OUTLINES)) {
    let order = 0;
    for (const [section, topics] of sections) {
      for (const [topic, subtopics] of topics) {
        out.push({ id: `${subject}::${topic}`, subject, section, topic, subtopics, objectives: [], order: order++, builtIn: true });
      }
    }
  }
  return out;
}
