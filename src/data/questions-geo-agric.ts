/**
 * ORIGINAL JAMB-STYLE PRACTICE QUESTIONS (added Dec 2026) for Geography and Agricultural Science.
 * Written for this app in the UTME format, following the UTME syllabus. They are NOT official past questions and carry no year.
 * Row format: [topic, subtopic, difficulty, question, A, B, C, D, answer, explanation]
 */
import type { Row } from './questions-handwritten';

type Outline = [section: string, topics: [topic: string, subtopics: string[]][]][];

export const GEOGRAPHY_OUTLINE: Outline = [
  ['Practical Geography', [
    ['Maps and Scale', ['Types of scale', 'Scale conversion', 'Distance and area measurement']],
    ['Contours and Relief Representation', ['Contour lines and intervals', 'Landforms on contour maps']],
    ['Map Reading and Interpretation', ['Direction and bearing', 'Grid references']],
    ['Statistical Diagrams', ['Graphs and charts']],
    ['Elementary Surveying', ['Chain and prismatic compass survey']],
  ]],
  ['Physical Geography', [
    ['The Earth and the Solar System', ['The solar system', 'Rotation and revolution', 'Latitude and longitude', 'Longitude and time']],
    ['Rocks', ['Types of rocks']],
    ['Landforms and Earth Movements', ['Tectonic processes', 'Volcanism']],
    ['Weathering and Mass Movement', ['Types of weathering']],
    ['Rivers', ['River processes and landforms']],
    ['Weather and Climate', ['Elements and instruments', 'Rainfall and winds', 'Climatic types']],
    ['Vegetation', ['World vegetation belts']],
    ['Soils', ['Soil formation and profile']],
    ['Environmental Hazards', ['Natural and human-induced hazards']],
  ]],
  ['Human Geography', [
    ['Population', ['Population distribution and growth', 'Migration']],
    ['Settlement', ['Rural and urban settlement']],
    ['Transport and Communication', ['Modes of transport']],
    ['Trade', ['Local and international trade']],
    ['Industry', ['Factors of industrial location']],
  ]],
  ['Regional Geography of Nigeria', [
    ['Location and Relief of Nigeria', ['Location and size', 'Relief and drainage']],
    ['Climate and Vegetation of Nigeria', ['Climate of Nigeria', 'Vegetation of Nigeria']],
    ['Population of Nigeria', ['Distribution of population']],
    ['Agriculture in Nigeria', ['Crops and livestock regions']],
    ['Minerals, Power and Industry in Nigeria', ['Mineral resources', 'Power and energy', 'Manufacturing industries']],
    ['Transport in Nigeria', ['Road, rail, water and air transport']],
  ]],
  ['Africa and ECOWAS', [
    ['ECOWAS', ['Aims and problems of ECOWAS']],
    ['Africa', ['Physical features of Africa', 'Economic activities in Africa']],
  ]],
  ['World Regional Geography', [
    ['World Regions', ['Major world features', 'Economic regions of the world']],
  ]],
];

export const GEOGRAPHY_ROWS: Row[] = [
  // Practical geography
  ['Maps and Scale', 'Scale conversion', 'e', 'A scale of 1 : 50,000 expressed as a statement of scale is', '1 cm represents 0.5 km', '1 cm represents 5 km', '1 cm represents 50 km', '1 cm represents 0.05 km', 'A', '50,000 cm = 500 m = 0.5 km, so 1 cm on the map represents 0.5 km on the ground.'],
  ['Maps and Scale', 'Scale conversion', 'm', 'On a map of scale 1 : 25,000, two towns are 8 cm apart. The actual distance between them is', '0.2 km', '2 km', '20 km', '200 km', 'B', '8 cm × 25,000 = 200,000 cm, and 200,000 cm ÷ 100,000 = 2 km.'],
  ['Maps and Scale', 'Distance and area measurement', 'h', 'On a map of scale 1 : 50,000, a rectangular farm measures 4 cm by 2 cm. The actual area of the farm is', '1 km²', '8 km²', '4 km²', '2 km²', 'D', 'At 1 cm = 0.5 km, the farm is 2 km by 1 km, so its area is 2 km². Check: 8 cm² × 0.25 km² per cm² = 2 km².'],
  ['Contours and Relief Representation', 'Contour lines and intervals', 'e', 'Lines drawn on a map joining places of equal height above sea level are called', 'isobars', 'isotherms', 'contours', 'isohyets', 'C', 'Contours join places of equal height; isobars join equal pressure, isotherms equal temperature and isohyets equal rainfall.'],
  ['Contours and Relief Representation', 'Landforms on contour maps', 'e', 'On a contour map, contour lines that are very close together indicate a', 'steep slope', 'gentle slope', 'flat plain', 'broad flood plain', 'A', 'Closely spaced contours mean height changes quickly over a short distance, which is a steep slope.'],
  ['Contours and Relief Representation', 'Landforms on contour maps', 'm', 'A V-shaped contour pattern in which the V points towards higher ground represents a', 'spur', 'ridge', 'col', 'valley', 'D', 'In a valley the contours bend upstream, so the V points towards higher ground; for a spur the V points towards lower ground.'],
  ['Contours and Relief Representation', 'Contour lines and intervals', 'h', 'The contour interval on a map is 20 m. Moving uphill from the 100 m contour, a walker crosses three more contour lines. The value of the third of these contours is', '120 m', '140 m', '160 m', '180 m', 'C', 'Each line adds 20 m: 120 m, 140 m, then 160 m. Check: 100 + (3 × 20) = 160 m.'],
  ['Map Reading and Interpretation', 'Direction and bearing', 'h', 'If the bearing of town X from town Y is 060°, the bearing of town Y from town X is', '240°', '120°', '300°', '180°', 'A', 'A back bearing is found by adding 180° to a bearing less than 180°: 060° + 180° = 240°.'],
  ['Statistical Diagrams', 'Graphs and charts', 'm', 'In a pie chart, a sector representing 25% of the total has an angle of', '25°', '90°', '45°', '180°', 'B', 'A pie chart has 360°, so 25% of 360° = 0.25 × 360° = 90°.'],
  ['Elementary Surveying', 'Chain and prismatic compass survey', 'm', 'In chain surveying, the short measurements taken at right angles from the chain line to nearby features are called', 'bearings', 'ranging poles', 'offsets', 'stations', 'C', 'Offsets are short perpendicular measurements from the chain line used to fix the position of features.'],

  // Physical geography
  ['The Earth and the Solar System', 'Longitude and time', 'm', 'When it is 12 noon at Greenwich (0°), the local time at a place on longitude 45°E is', '9:00 a.m.', '3:00 p.m.', '12 midnight', '4:00 p.m.', 'B', 'Every 15° equals 1 hour, so 45° = 3 hours; places east are ahead, giving 3:00 p.m. Check: 45 × 4 minutes = 180 minutes = 3 hours.'],
  ['The Earth and the Solar System', 'Longitude and time', 'h', 'Town P is on longitude 30°E and town Q is on longitude 15°W. When it is 2:00 p.m. at P, the local time at Q is', '5:00 p.m.', '12 noon', '1:00 p.m.', '11:00 a.m.', 'D', 'The difference is 30° + 15° = 45°, which is 45 ÷ 15 = 3 hours; Q is west of P, so it is 3 hours behind: 2:00 p.m. − 3 hours = 11:00 a.m.'],
  ['The Earth and the Solar System', 'Longitude and time', 'h', 'The local time at place X is 10:00 a.m. when it is 12 noon at Greenwich. The longitude of X is', '30°E', '15°W', '30°W', '60°W', 'C', 'X is 2 hours behind Greenwich, so it is west; 2 × 15° = 30°, giving 30°W. Check: 30° × 4 minutes = 120 minutes = 2 hours.'],
  ['The Earth and the Solar System', 'Rotation and revolution', 'e', 'The rotation of the earth on its axis causes', 'the change of seasons', 'day and night', 'the solstices', 'the equinoxes', 'B', 'As the earth spins on its axis, each place turns towards the sun (day) and away from it (night).'],
  ['Rocks', 'Types of rocks', 'e', 'Granite is an example of', 'a sedimentary rock', 'a metamorphic rock', 'an organic rock', 'an igneous rock', 'D', 'Granite forms from magma that cooled slowly deep inside the earth, so it is an intrusive igneous rock.'],
  ['Landforms and Earth Movements', 'Volcanism', 'm', 'A sheet of magma that solidifies horizontally between layers of rock is called a', 'dyke', 'batholith', 'sill', 'crater', 'C', 'A sill lies parallel to the rock layers, while a dyke cuts across them vertically.'],
  ['Weathering and Mass Movement', 'Types of weathering', 'm', 'The peeling off of the outer layers of rock caused by repeated heating by day and cooling by night, common in hot deserts, is', 'carbonation', 'oxidation', 'hydrolysis', 'exfoliation', 'D', 'Exfoliation is a form of physical weathering caused by expansion and contraction of rock surfaces under large daily temperature changes.'],
  ['Rivers', 'River processes and landforms', 'm', 'Which of the following features is associated with the upper course of a river?', 'Delta', 'Levee', 'V-shaped valley with interlocking spurs', 'Ox-bow lake', 'C', 'In the upper course, vertical erosion is dominant and forms V-shaped valleys and interlocking spurs; deltas, levees and ox-bow lakes form in the lower course.'],
  ['Weather and Climate', 'Elements and instruments', 'e', 'Relative humidity is measured with a', 'hygrometer', 'barometer', 'anemometer', 'rain gauge', 'A', 'A hygrometer (such as the wet-and-dry bulb thermometer) measures humidity; a barometer measures pressure and an anemometer wind speed.'],
  ['Weather and Climate', 'Rainfall and winds', 'm', 'Rainfall that results when warm moist air is forced to rise over a mountain barrier is', 'convectional rainfall', 'frontal rainfall', 'cyclonic rainfall', 'relief (orographic) rainfall', 'D', 'Air forced up a mountain cools, condenses and gives relief rainfall on the windward side.'],
  ['Weather and Climate', 'Climatic types', 'h', 'A climate with high temperatures all year, a small annual temperature range, and rain in every month with two peaks is the', 'equatorial climate', 'Mediterranean climate', 'hot desert climate', 'tropical continental climate', 'A', 'The equatorial climate is hot and wet throughout the year, with a small temperature range and double rainfall maxima.'],
  ['Vegetation', 'World vegetation belts', 'm', 'Trees and shrubs with small leathery leaves and thick bark, adapted to hot dry summers and mild wet winters, are typical of', 'tropical rainforest', 'Mediterranean vegetation', 'tundra', 'coniferous forest', 'B', 'Mediterranean plants have leathery leaves and thick bark to reduce water loss during the hot dry summer.'],
  ['Soils', 'Soil formation and profile', 'm', 'In a soil profile, the horizon from which soluble materials are washed down (leached) is the', 'B-horizon', 'C-horizon', 'A-horizon', 'bedrock', 'C', 'The A-horizon is the zone of eluviation, where materials are washed out; they are deposited in the B-horizon.'],
  ['Environmental Hazards', 'Natural and human-induced hazards', 'e', 'Which of the following is a human-induced environmental hazard?', 'Earthquake', 'Volcanic eruption', 'Tsunami', 'Oil spillage', 'D', 'Oil spillage results from human activities; earthquakes, volcanic eruptions and tsunamis are natural hazards.'],

  // Human geography
  ['Population', 'Migration', 'e', 'The movement of people from villages to towns in search of jobs and amenities is called', 'emigration', 'rural-urban migration', 'transhumance', 'immigration', 'B', 'Rural-urban migration is movement from the countryside to towns, usually for jobs and social amenities.'],
  ['Population', 'Population distribution and growth', 'h', 'A population pyramid with a broad base and a narrow apex indicates', 'a low birth rate and long life expectancy', 'an ageing population', 'a high birth rate and a youthful population', 'zero population growth', 'C', 'A broad base shows many children from a high birth rate, and a narrow top shows few old people.'],
  ['Settlement', 'Rural and urban settlement', 'e', 'A settlement pattern in which houses are arranged in a line along a road or river is described as', 'nucleated', 'dispersed', 'isolated', 'linear', 'D', 'A linear (ribbon) settlement stretches along a routeway such as a road, railway or river.'],
  ['Transport and Communication', 'Modes of transport', 'm', 'The mode of transport best suited to carrying bulky goods of low value over long distances is', 'water transport', 'air transport', 'road transport', 'motorcycle transport', 'A', 'Water transport has the lowest cost per tonne over long distances, so it suits bulky, low-value goods; air transport is the most expensive.'],
  ['Trade', 'Local and international trade', 'e', 'Trade between two countries only is called', 'bilateral trade', 'multilateral trade', 'entrepot trade', 'internal trade', 'A', 'Bilateral trade involves two countries; multilateral trade involves more than two.'],
  ['Industry', 'Factors of industrial location', 'm', 'Industries whose raw materials lose much weight during processing, such as cement manufacturing, are usually located near the', 'source of raw materials', 'market', 'capital city', 'labour supply', 'A', 'Locating near the raw materials avoids paying to transport the waste part of heavy, weight-losing materials such as limestone.'],

  // Regional geography of Nigeria
  ['Location and Relief of Nigeria', 'Location and size', 'e', 'Nigeria lies approximately between latitudes', '0° and 10°N', '4°N and 14°N', '10°N and 20°N', '4°S and 14°S', 'B', 'Nigeria lies roughly between latitudes 4°N and 14°N and longitudes 3°E and 15°E.'],
  ['Location and Relief of Nigeria', 'Relief and drainage', 'e', 'The River Niger and the River Benue meet at', 'Jebba', 'Onitsha', 'Lokoja', 'Makurdi', 'C', 'The confluence of the Niger and the Benue is at Lokoja in Kogi State.'],
  ['Climate and Vegetation of Nigeria', 'Climate of Nigeria', 'e', 'The dry, dusty wind that blows over Nigeria from the Sahara during the dry season is the', 'south-west monsoon', 'sea breeze', 'westerlies', 'north-east trade wind (harmattan)', 'D', 'The harmattan is the dry north-east trade wind from the Sahara that brings dust and dryness in the dry season.'],
  ['Climate and Vegetation of Nigeria', 'Vegetation of Nigeria', 'm', 'The vegetation belt that covers the largest area of Nigeria is the', 'Guinea savanna', 'tropical rainforest', 'mangrove swamp forest', 'Sahel savanna', 'A', 'The Guinea savanna stretches across the middle of the country and covers more of Nigeria than any other belt.'],
  ['Population of Nigeria', 'Distribution of population', 'h', 'Which of the following areas of Nigeria is sparsely populated?', 'The Lagos area', 'The Kano close-settled zone', 'The Middle Belt', 'The Onitsha–Owerri area of the south-east', 'C', 'The Middle Belt has low population densities, partly due to past slave raids, tsetse infestation and poorer soils, while the other areas are densely settled.'],
  ['Agriculture in Nigeria', 'Crops and livestock regions', 'e', 'Groundnut in Nigeria is grown mainly in the', 'rainforest belt', 'northern savanna', 'mangrove swamps', 'Niger Delta creeks', 'B', 'Groundnut needs light, well-drained soils and moderate rainfall, which the northern savanna provides.'],
  ['Minerals, Power and Industry in Nigeria', 'Mineral resources', 'e', 'Tin and columbite in Nigeria are mined mainly on the', 'Udi Plateau', 'Sokoto Plains', 'Niger Delta', 'Jos Plateau', 'D', 'The Jos Plateau is Nigeria\'s main area of tin and columbite mining.'],
  ['Minerals, Power and Industry in Nigeria', 'Manufacturing industries', 'h', 'Ajaokuta in Kogi State is known for', 'an oil refinery', 'an integrated steel complex', 'a hydro-electric dam', 'a sugar factory', 'B', 'Ajaokuta is the site of Nigeria\'s integrated iron and steel complex.'],
  ['Minerals, Power and Industry in Nigeria', 'Power and energy', 'm', 'The Kainji hydro-electric dam is built on the River', 'Benue', 'Kaduna', 'Niger', 'Ogun', 'C', 'Kainji Dam is on the River Niger in Niger State; Shiroro Dam is on the River Kaduna.'],
  ['Transport in Nigeria', 'Road, rail, water and air transport', 'm', 'Which of the following Nigerian seaports is located in Rivers State?', 'Apapa', 'Calabar', 'Warri', 'Port Harcourt', 'D', 'Port Harcourt is in Rivers State; Apapa is in Lagos, Calabar in Cross River and Warri in Delta State.'],

  // Africa and ECOWAS
  ['ECOWAS', 'Aims and problems of ECOWAS', 'e', 'The Economic Community of West African States (ECOWAS) was established in 1975 by the Treaty of', 'Lagos', 'Abuja', 'Accra', 'Lome', 'A', 'ECOWAS was formed on 28 May 1975 when the Treaty of Lagos was signed.'],
  ['Africa', 'Physical features of Africa', 'm', 'The Great Rift Valley of East Africa was formed mainly by', 'river erosion', 'glaciation', 'faulting', 'wind deposition', 'C', 'The Rift Valley was formed when land sank between roughly parallel faults in the earth\'s crust.'],
  ['Africa', 'Economic activities in Africa', 'm', 'The Kariba Dam, a major source of hydro-electric power in southern Africa, is on the River', 'Nile', 'Zambezi', 'Congo', 'Volta', 'B', 'Kariba Dam lies on the Zambezi between Zambia and Zimbabwe; Akosombo Dam is on the Volta.'],

  // World regional geography
  ['World Regions', 'Economic regions of the world', 'm', 'The Ruhr region of Germany developed as a major industrial area mainly because of its', 'tin deposits', 'rubber plantations', 'gold fields', 'coal deposits', 'D', 'Large coal deposits supplied fuel for iron, steel and other heavy industries in the Ruhr.'],
  ['World Regions', 'Major world features', 'e', 'The Panama Canal links the', 'Mediterranean Sea and the Red Sea', 'Atlantic and Pacific Oceans', 'Atlantic and Indian Oceans', 'Pacific and Indian Oceans', 'B', 'The Panama Canal cuts across Central America to link the Atlantic and Pacific Oceans; the Suez Canal links the Mediterranean and Red Seas.'],
];

export const AGRIC_OUTLINE: Outline = [
  ['General Agriculture', [
    ['Meaning and Importance of Agriculture', ['Branches of agriculture', 'Importance of agriculture']],
    ['Problems of Agriculture in Nigeria', ['Causes and solutions']],
    ['Agricultural Policies and Programmes', ['Government programmes and institutions']],
    ['Land Tenure', ['Land tenure systems and the Land Use Act']],
  ]],
  ['Agricultural Ecology', [
    ['Soil Formation and Properties', ['Soil formation', 'Soil texture and structure']],
    ['Soil Fertility', ['Plant nutrients', 'Fertilizers and manures', 'Maintenance of soil fertility']],
    ['Irrigation and Drainage', ['Irrigation methods', 'Drainage']],
  ]],
  ['Crop Production', [
    ['Crop Classification', ['Classification of crops']],
    ['Crop Husbandry', ['Husbandry of major crops', 'Propagation methods']],
    ['Crop Pests and Diseases', ['Pests of crops', 'Diseases of crops']],
    ['Weeds', ['Weeds and their control']],
    ['Forestry', ['Forest management and products']],
  ]],
  ['Animal Production', [
    ['Farm Animals', ['Types and breeds of farm animals']],
    ['Animal Nutrition', ['Feeds and nutrients']],
    ['Animal Reproduction', ['Reproductive processes']],
    ['Animal Health', ['Diseases of farm animals', 'Parasites of farm animals']],
    ['Fisheries', ['Fish farming']],
  ]],
  ['Agricultural Economics and Extension', [
    ['Farm Management', ['Factors of production', 'Farm records']],
    ['Marketing of Agricultural Produce', ['Marketing channels and problems']],
    ['Agricultural Extension', ['Extension methods']],
  ]],
  ['Agricultural Engineering', [
    ['Farm Machinery and Implements', ['Farm tools and implements', 'Tractors and maintenance']],
    ['Farm Power', ['Sources of farm power']],
  ]],
];

export const AGRIC_ROWS: Row[] = [
  // General agriculture
  ['Meaning and Importance of Agriculture', 'Branches of agriculture', 'e', 'The branch of agriculture that deals with the rearing of farm animals is', 'agronomy', 'horticulture', 'animal husbandry', 'silviculture', 'C', 'Animal husbandry is the rearing and care of farm animals; agronomy deals with field crops and silviculture with forest trees.'],
  ['Meaning and Importance of Agriculture', 'Importance of agriculture', 'e', 'Which of the following is NOT an importance of agriculture to the Nigerian economy?', 'Provision of food', 'Provision of raw materials for industries', 'Provision of employment', 'Causing environmental pollution', 'D', 'Pollution is a harmful effect, not a benefit; agriculture provides food, raw materials and jobs.'],
  ['Problems of Agriculture in Nigeria', 'Causes and solutions', 'm', 'Which of the following is a major problem of agriculture in Nigeria?', 'Easy access to cheap credit by all farmers', 'Inadequate storage and processing facilities', 'Over-use of modern machinery by small-scale farmers', 'Too many extension workers per farmer', 'B', 'Poor storage and processing facilities lead to heavy post-harvest losses; the other options are not problems Nigerian farmers face.'],
  ['Agricultural Policies and Programmes', 'Government programmes and institutions', 'm', 'Operation Feed the Nation (OFN) was launched in Nigeria in 1976 by the government of', 'Yakubu Gowon', 'Olusegun Obasanjo', 'Shehu Shagari', 'Ibrahim Babangida', 'B', 'OFN was launched in 1976 under the military government of General Olusegun Obasanjo to boost food production.'],
  ['Agricultural Policies and Programmes', 'Government programmes and institutions', 'm', 'The main purpose of the River Basin Development Authorities in Nigeria is to', 'develop water resources for irrigation and agriculture', 'build seaports', 'regulate crude oil exploration', 'construct federal highways', 'A', 'River Basin Development Authorities develop dams and water resources, especially for irrigation farming.'],
  ['Land Tenure', 'Land tenure systems and the Land Use Act', 'm', 'The Land Use Act of 1978 vests the ownership of land in each state in the', 'traditional rulers', 'family heads', 'Federal Ministry of Agriculture', 'state governor', 'D', 'The Land Use Act vests all land in a state in the Governor, who holds it in trust for the people.'],
  ['Land Tenure', 'Land tenure systems and the Land Use Act', 'h', 'A disadvantage of the communal land tenure system is that it', 'discourages long-term investment such as tree crops because of insecurity of tenure', 'makes land easy to use as collateral for loans', 'allows unlimited private ownership of land', 'encourages large-scale mechanised farming', 'A', 'Under communal tenure the individual farmer has no secure title, so permanent improvements and tree crops are discouraged and the land cannot easily be pledged for loans.'],

  // Agricultural ecology
  ['Soil Formation and Properties', 'Soil formation', 'e', 'The breakdown of parent rock into smaller particles during soil formation is called', 'leaching', 'weathering', 'liming', 'erosion', 'B', 'Weathering breaks down parent rock physically and chemically to form soil particles.'],
  ['Soil Formation and Properties', 'Soil formation', 'm', 'Which of the following is NOT a factor of soil formation?', 'Parent material', 'Climate', 'Crop rotation', 'Topography', 'C', 'The factors of soil formation are parent material, climate, living organisms, topography and time; crop rotation is a farming practice.'],
  ['Soil Formation and Properties', 'Soil texture and structure', 'm', 'Which soil type has the highest water-holding capacity?', 'Sandy soil', 'Gravelly soil', 'Loamy sand', 'Clay soil', 'D', 'Clay has very fine particles with many tiny pores and a large surface area, so it holds the most water.'],
  ['Soil Fertility', 'Plant nutrients', 'e', 'Which of the following is a macronutrient required by plants?', 'Nitrogen', 'Zinc', 'Copper', 'Boron', 'A', 'Nitrogen is needed in large amounts; zinc, copper and boron are micronutrients needed in small amounts.'],
  ['Soil Fertility', 'Plant nutrients', 'm', 'Yellowing (chlorosis) that starts on the older leaves of a maize plant is mainly a sign of deficiency of', 'calcium', 'nitrogen', 'copper', 'sulphur', 'B', 'Nitrogen is mobile in the plant and moves from older to younger leaves, so the older leaves turn yellow first when it is lacking.'],
  ['Soil Fertility', 'Fertilizers and manures', 'h', 'How many kilograms of nitrogen are contained in a 50 kg bag of urea that contains 46% nitrogen?', '4.6 kg', '9.2 kg', '23 kg', '46 kg', 'C', '46% of 50 kg = 0.46 × 50 = 23 kg. Check: 50 ÷ 2 = 25 and 25 − (4% of 50 = 2) = 23 kg.'],
  ['Soil Fertility', 'Fertilizers and manures', 'h', 'A 50 kg bag of NPK 15-15-15 fertilizer contains how many kilograms of potassium oxide (K₂O)?', '15 kg', '7.5 kg', '5 kg', '22.5 kg', 'B', 'The third figure is the percentage of K₂O, so 15% of 50 kg = 0.15 × 50 = 7.5 kg. Check: 10% is 5 kg and 5% is 2.5 kg, total 7.5 kg.'],
  ['Soil Fertility', 'Maintenance of soil fertility', 'm', 'Which of the following practices helps to maintain soil fertility?', 'Bush burning', 'Continuous cropping', 'Overgrazing', 'Crop rotation that includes legumes', 'D', 'Rotating crops and including legumes, which fix nitrogen, helps to keep the soil fertile.'],
  ['Irrigation and Drainage', 'Irrigation methods', 'm', 'The method of irrigation in which water is applied drop by drop to the root zone through small pipes is', 'flood irrigation', 'sprinkler irrigation', 'furrow irrigation', 'drip (trickle) irrigation', 'D', 'Drip irrigation delivers small amounts of water directly to the roots through small tubes and emitters, saving water.'],
  ['Irrigation and Drainage', 'Irrigation methods', 'm', 'A disadvantage of poorly managed irrigation is that it can cause', 'salinization of the soil', 'increased crop yield', 'all-year-round cropping', 'water supply in the dry season', 'A', 'When irrigation water evaporates without proper drainage, salts build up in the soil and harm crops.'],

  // Crop production
  ['Crop Classification', 'Classification of crops', 'e', 'Which of the following crops is a legume?', 'Maize', 'Cowpea', 'Cassava', 'Sorghum', 'B', 'Cowpea belongs to the legume family and bears its seeds in pods; maize and sorghum are cereals and cassava is a root crop.'],
  ['Crop Classification', 'Classification of crops', 'm', 'Cassava is classified as a', 'cereal', 'legume', 'root/tuber crop', 'fibre crop', 'C', 'Cassava is grown for its swollen starchy roots, so it is a root/tuber crop.'],
  ['Crop Husbandry', 'Husbandry of major crops', 'm', 'Young cocoa seedlings in the nursery are shaded mainly because they', 'cannot tolerate direct intense sunlight when young', 'need cold temperatures to grow', 'are pollinated by wind', 'grow only in darkness', 'A', 'Young cocoa plants are damaged by strong direct sunlight, so they are given shade in the nursery and early field stage.'],
  ['Crop Husbandry', 'Propagation methods', 'e', 'Yam is commonly propagated by', 'seeds', 'stem cuttings', 'budding', 'setts (pieces of tuber)', 'D', 'Farmers plant small whole tubers or cut pieces of tuber called setts to grow yam.'],
  ['Crop Husbandry', 'Husbandry of major crops', 'h', 'Maize planted at a spacing of 75 cm × 25 cm with one plant per stand gives approximately how many plants per hectare?', '53,333', '5,333', '133,333', '40,000', 'A', 'Each plant occupies 0.75 m × 0.25 m = 0.1875 m², and 10,000 m² ÷ 0.1875 m² = 53,333 plants. Check: 100,000,000 cm² ÷ (75 × 25 = 1,875 cm²) = 53,333.'],
  ['Crop Pests and Diseases', 'Pests of crops', 'm', 'The stem borer is a major pest of', 'cocoa', 'maize', 'yam', 'groundnut', 'B', 'Stem borer larvae tunnel into maize stems, weakening the plant and reducing yield.'],
  ['Crop Pests and Diseases', 'Diseases of crops', 'm', 'Cassava mosaic disease is caused by a', 'fungus', 'bacterium', 'virus', 'nematode', 'C', 'Cassava mosaic disease is a viral disease that causes mottled, distorted leaves and stunted growth.'],
  ['Crop Pests and Diseases', 'Diseases of crops', 'h', 'The insect vector that transmits cassava mosaic disease is the', 'aphid', 'mealybug', 'grasshopper', 'whitefly', 'D', 'The whitefly carries the cassava mosaic virus from infected to healthy plants as it feeds.'],
  ['Weeds', 'Weeds and their control', 'e', 'The use of herbicides to control weeds is an example of', 'cultural control', 'biological control', 'chemical control', 'mechanical control', 'C', 'Herbicides are chemicals, so their use is chemical weed control.'],
  ['Forestry', 'Forest management and products', 'm', 'The practice of growing trees and arable crops together on the same piece of land is called', 'agroforestry (taungya)', 'afforestation', 'deforestation', 'shifting cultivation', 'A', 'In agroforestry, such as the taungya system, farmers grow food crops between young forest trees.'],
  ['Forestry', 'Forest management and products', 'e', 'The planting of trees on land that had no forest before is called', 'deforestation', 'reforestation', 'lumbering', 'afforestation', 'D', 'Afforestation establishes a forest where none existed; reforestation replants a forest that was cut down.'],

  // Animal production
  ['Farm Animals', 'Types and breeds of farm animals', 'e', 'Which of the following farm animals is a ruminant?', 'Pig', 'Goat', 'Rabbit', 'Chicken', 'B', 'A goat has a four-chambered stomach and chews the cud, so it is a ruminant.'],
  ['Farm Animals', 'Types and breeds of farm animals', 'e', 'Red Sokoto is a Nigerian breed of', 'cattle', 'sheep', 'goat', 'pig', 'C', 'Red Sokoto (Maradi) is a goat breed known for its good-quality skin.'],
  ['Animal Nutrition', 'Feeds and nutrients', 'h', 'In ruminants, the compartment of the stomach known as the true stomach is the', 'abomasum', 'rumen', 'reticulum', 'omasum', 'A', 'The abomasum secretes digestive enzymes like the stomach of non-ruminants, so it is called the true stomach.'],
  ['Animal Reproduction', 'Reproductive processes', 'm', 'The gestation period of a sow is about', '21 days', '150 days', '114 days', '283 days', 'C', 'A sow carries her piglets for about 114 days (3 months, 3 weeks and 3 days); about 150 days is for goats and 283 days for cows.'],
  ['Animal Health', 'Diseases of farm animals', 'm', 'Newcastle disease of poultry is caused by a', 'bacterium', 'protozoan', 'fungus', 'virus', 'D', 'Newcastle disease is a viral disease of birds and is prevented by vaccination.'],
  ['Animal Health', 'Diseases of farm animals', 'h', 'Trypanosomiasis in cattle is transmitted by the', 'tsetse fly', 'mosquito', 'housefly', 'tick', 'A', 'Tsetse flies carry the trypanosome parasites and pass them to cattle when they suck blood.'],
  ['Animal Health', 'Parasites of farm animals', 'e', 'Which of the following is an ectoparasite of farm animals?', 'Tapeworm', 'Liver fluke', 'Tick', 'Roundworm', 'C', 'Ticks live on the outside of the animal\'s body, so they are ectoparasites; the others live inside the body.'],
  ['Fisheries', 'Fish farming', 'e', 'Which of the following fish is commonly raised in fish ponds in Nigeria?', 'Shark', 'Tilapia', 'Cod', 'Salmon', 'B', 'Tilapia, like catfish, grows well in warm freshwater ponds and is widely farmed in Nigeria.'],
  ['Fisheries', 'Fish farming', 'm', 'Lime is applied to fish ponds mainly to', 'kill all the fish in the pond', 'make the water salty', 'correct acidity of the pond water and soil', 'reduce the oxygen in the water', 'C', 'Liming raises the pH of acidic ponds, making conditions better for fish and plankton.'],

  // Agricultural economics and extension
  ['Farm Management', 'Factors of production', 'e', 'The reward for land as a factor of production is', 'wages', 'interest', 'profit', 'rent', 'D', 'Land earns rent, labour earns wages, capital earns interest and the entrepreneur earns profit.'],
  ['Farm Management', 'Farm records', 'm', 'The farm record that shows the money received and the money spent in a farm business is the', 'inventory record', 'production record', 'feeding record', 'cash analysis (cash book)', 'D', 'The cash analysis book records all receipts and payments of the farm business.'],
  ['Farm Management', 'Farm records', 'h', 'A farmer spent ₦40,000 on inputs and sold the produce for ₦65,000. The farmer\'s profit as a percentage of cost is', '25%', '38.5%', '62.5%', '162.5%', 'C', 'Profit = ₦65,000 − ₦40,000 = ₦25,000, and (25,000 ÷ 40,000) × 100 = 62.5%. Check: 62.5% of ₦40,000 = ₦25,000.'],
  ['Marketing of Agricultural Produce', 'Marketing channels and problems', 'm', 'Which of the following is a problem of marketing agricultural produce in Nigeria?', 'Good rural feeder roads', 'Perishability of produce and poor storage', 'Stable prices all year', 'Very few middlemen', 'B', 'Many farm products spoil quickly and storage is poor, so farmers are often forced to sell at low prices.'],
  ['Agricultural Extension', 'Extension methods', 'e', 'The main role of an agricultural extension worker is to', 'buy all the produce of farmers', 'pass new farming techniques and research findings on to farmers', 'collect taxes from farmers', 'own large farms in the village', 'B', 'Extension workers link research institutes and farmers by teaching improved practices.'],

  // Agricultural engineering
  ['Farm Machinery and Implements', 'Farm tools and implements', 'e', 'The tractor-drawn implement used to break up and turn over hard soil during primary tillage is the', 'harrow', 'plough', 'ridger', 'planter', 'B', 'The plough does primary tillage by cutting and turning the soil; the harrow is used afterwards to break clods.'],
  ['Farm Power', 'Sources of farm power', 'e', 'Using oxen to pull a plough is an example of', 'mechanical power', 'solar power', 'animal power', 'electrical power', 'C', 'Work animals such as oxen, donkeys and horses provide animal power on the farm.'],
  ['Farm Machinery and Implements', 'Tractors and maintenance', 'h', 'The part of a tractor that transmits engine power to drive implements such as a rotavator is the', 'radiator', 'battery', 'steering wheel', 'power take-off (PTO)', 'D', 'The power take-off shaft transfers power from the tractor engine to operate attached implements.'],
];
