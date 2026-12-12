/**
 * ORIGINAL JAMB-STYLE PRACTICE QUESTIONS (added Dec 2026) for History and Civic Education.
 * Written for this app in the UTME format, following the UTME syllabus. They are NOT official past questions and carry no year.
 * Row format: [topic, subtopic, difficulty, question, A, B, C, D, answer, explanation]
 */
import type { Row } from './questions-handwritten';

type Outline = [section: string, topics: [topic: string, subtopics: string[]][]][];

export const HISTORY_OUTLINE: Outline = [
  ['Nigeria Area up to 1800', [
    ['Early Centres of Civilization', ['Nok', 'Igbo-Ukwu', 'Ife', 'Benin']],
    ['States and Kingdoms', ['Oyo', 'Hausa States', 'Kanem-Borno', 'Igala', 'Nupe', 'Jukun', 'Niger Delta States']],
    ['External Contacts', ['Trans-Saharan Influence and Islam', 'Trans-Atlantic Slave Trade']],
  ]],
  ['Nigeria Area 1800-1900', [
    ['The Sokoto Jihad', ['The Jihad of 1804', 'Sokoto Caliphate']],
    ['Decline of Oyo and the Yoruba Wars', ['Collapse of Old Oyo', 'Yoruba Wars']],
    ['Niger Delta and the Palm Oil Trade', ['Legitimate Trade', 'Jaja of Opobo', 'Nana of Itsekiri']],
    ['Christian Missions', ['Missionary Activities']],
    ['British Conquest', ['Conquest of Lagos', 'Royal Niger Company', 'Benin Expedition']],
  ]],
  ['Colonial Rule in Nigeria', [
    ['Colonial Administration in Nigeria', ['Indirect Rule', 'Amalgamation']],
    ['Colonial Economy', ['Cash Crops and Marketing Boards', 'Transport and Currency']],
    ['Nationalism', ['Nationalist Movements', 'Political Parties']],
    ['Constitutional Development', ['Clifford Constitution', 'Richards Constitution', 'Macpherson Constitution', 'Lyttelton Constitution', 'Independence']],
  ]],
  ['Nigeria since Independence', [
    ['The First Republic', ['Republican Constitution', 'Crises of the First Republic']],
    ['Military Rule and the Civil War', ['Military Regimes', 'Nigerian Civil War']],
    ['The Second Republic', ['1979 Constitution']],
    ['Transition Programmes and the Fourth Republic', ['Transition Programmes', 'Fourth Republic']],
    ['Nigerian Foreign Policy', ['Africa as Centrepiece', 'Peacekeeping']],
  ]],
  ['Africa and the Wider World', [
    ['Western Sudanese Empires', ['Ghana Empire', 'Mali Empire', 'Songhai Empire']],
    ['Trans-Saharan Trade', ['Trade Items and Routes']],
    ['The Mfecane', ['Rise of the Zulu']],
    ['Scramble and Partition of Africa', ['Berlin Conference']],
    ['Decolonisation', ['Independence of African States']],
    ['Apartheid in South Africa', ['Apartheid Policy']],
    ['African Organisations', ['OAU and AU', 'ECOWAS']],
  ]],
];

export const HISTORY_ROWS: Row[] = [
  // Nigeria area up to 1800
  ['Early Centres of Civilization', 'Nok', 'e', 'The ancient Nok culture of central Nigeria is best known for its', 'bronze castings', 'terracotta sculptures', 'ivory carvings', 'stone monoliths', 'B', 'Nok culture, first identified around Nok village in present-day Kaduna State, is famous for its terracotta figures and early iron working.'],
  ['Early Centres of Civilization', 'Igbo-Ukwu', 'm', 'The archaeologist who carried out the main excavations at Igbo-Ukwu was', 'Bernard Fagg', 'Frank Willett', 'Thurstan Shaw', 'Leo Frobenius', 'C', 'Thurstan Shaw excavated Igbo-Ukwu between 1959 and 1964 and uncovered its bronzes. Bernard Fagg is linked with Nok, while Willett and Frobenius are linked with Ife.'],
  ['Early Centres of Civilization', 'Ife', 'e', 'In Yoruba tradition, the ancestor regarded as the founder of Ile-Ife is', 'Oduduwa', 'Oranmiyan', 'Sango', 'Afonja', 'A', 'Yoruba tradition names Oduduwa as the founder of Ile-Ife and the ancestor of the Yoruba ruling houses.'],
  ['Early Centres of Civilization', 'Benin', 'm', 'The Oba of Benin under whom the kingdom expanded greatly in the 15th century was', 'Ovonramwen', 'Eweka I', 'Akenzua II', 'Ewuare', 'D', 'Oba Ewuare, who reigned in the mid-15th century, rebuilt Benin City and greatly extended the kingdom.'],
  ['States and Kingdoms', 'Oyo', 'm', 'In the Old Oyo Empire, the Oyo Mesi was headed by the', 'Bashorun', 'Are-Ona-Kakanfo', 'Aremo', 'Alaafin', 'A', 'The Bashorun was the head of the Oyo Mesi, the council of seven kingmakers that checked the power of the Alaafin.'],
  ['States and Kingdoms', 'Hausa States', 'm', 'Which of the following was NOT one of the Hausa Bakwai?', 'Daura', 'Gobir', 'Kebbi', 'Rano', 'C', 'Kebbi was one of the Banza Bakwai; Daura, Gobir and Rano were among the seven Hausa Bakwai.'],
  ['States and Kingdoms', 'Kanem-Borno', 'h', 'In the late 15th century, Mai Ali Ghaji established a new capital for Borno at', 'Njimi', 'Birni Ngazargamu', 'Kukawa', 'Dikwa', 'B', 'Ali Ghaji founded Birni Ngazargamu. Njimi was the old capital of Kanem, and Kukawa was built much later by al-Kanemi.'],
  ['States and Kingdoms', 'Igala', 'e', 'The traditional ruler of the Igala kingdom is known as the', 'Etsu', 'Aku Uka', 'Attah', 'Obong', 'C', 'The Attah of Igala rules from Idah; Etsu is the Nupe title and Aku Uka is the Jukun title.'],
  ['States and Kingdoms', 'Nupe', 'm', 'The legendary founder of the Nupe kingdom was', 'Bayajidda', 'Tsoede', 'Oranmiyan', 'Eweka I', 'B', 'Tradition holds that Tsoede (also called Edegi) founded the Nupe kingdom.'],
  ['States and Kingdoms', 'Jukun', 'h', 'The Jukun kingdom, also known as Kwararafa, had its later capital at', 'Bida', 'Idah', 'Ilorin', 'Wukari', 'D', 'Wukari became the seat of the Aku Uka, the ruler of the Jukun.'],
  ['States and Kingdoms', 'Niger Delta States', 'm', 'The basic political and commercial unit in the Eastern Niger Delta city-states was the', 'House system', 'age-grade system', 'emirate system', 'Ogboni society', 'A', 'City-states such as Bonny and Elem Kalabari were organised into Houses (canoe houses) headed by wealthy traders.'],
  ['External Contacts', 'Trans-Atlantic Slave Trade', 'e', 'Britain abolished its slave trade in', '1787', '1833', '1807', '1885', 'C', 'The British Parliament abolished the slave trade in 1807; slavery itself was abolished in British colonies in 1833.'],

  // Nigeria area 1800-1900
  ['The Sokoto Jihad', 'The Jihad of 1804', 'e', 'The Sokoto Jihad of 1804 was led by', 'Muhammad Bello', 'Usman dan Fodio', 'Abdullahi dan Fodio', 'Muhammad al-Kanemi', 'B', 'Sheikh Usman dan Fodio launched the Jihad in 1804, which led to the founding of the Sokoto Caliphate.'],
  ['The Sokoto Jihad', 'The Jihad of 1804', 'm', 'The scholar who led Borno\'s successful resistance against the Jihadists was', 'Yunfa', 'Abdullahi dan Fodio', 'Afonja', 'Muhammad al-Amin al-Kanemi', 'D', 'Al-Kanemi led Borno\'s resistance to the Jihadists and later became the effective ruler of Borno.'],
  ['The Sokoto Jihad', 'Sokoto Caliphate', 'h', 'For administrative purposes, the Sokoto Caliphate was divided into two parts, with headquarters at Sokoto and', 'Kano', 'Gwandu', 'Ilorin', 'Bauchi', 'B', 'The western emirates were supervised from Gwandu under Abdullahi dan Fodio, while Muhammad Bello oversaw the eastern part from Sokoto.'],
  ['Decline of Oyo and the Yoruba Wars', 'Collapse of Old Oyo', 'm', 'The Are-Ona-Kakanfo whose revolt at Ilorin contributed to the collapse of Old Oyo was', 'Afonja', 'Gaha', 'Kurunmi', 'Ogunmola', 'A', 'Afonja\'s rebellion at Ilorin around 1817 weakened Oyo and opened the way for Ilorin to come under the Sokoto Caliphate.'],
  ['Decline of Oyo and the Yoruba Wars', 'Yoruba Wars', 'h', 'The battle of Osogbo (about 1840) is significant in Yoruba history because Ibadan forces', 'destroyed Old Oyo', 'captured Lagos', 'halted the southward advance of Ilorin', 'ended the Kiriji War', 'C', 'Ibadan\'s victory at Osogbo stopped the Ilorin forces from pushing further south into Yorubaland. The Kiriji War came decades later.'],
  ['Niger Delta and the Palm Oil Trade', 'Jaja of Opobo', 'm', 'In 1869 Jaja founded the state of Opobo after breaking away from', 'Calabar', 'Brass', 'Itsekiri', 'Bonny', 'D', 'Jaja left Bonny after a dispute between rival Houses and founded Opobo, which became a major palm oil market.'],
  ['Christian Missions', 'Missionary Activities', 'e', 'The first African to be consecrated a bishop of the Anglican Church, in 1864, was', 'Thomas Birch Freeman', 'Samuel Ajayi Crowther', 'Henry Townsend', 'Hope Waddell', 'B', 'Samuel Ajayi Crowther of the Church Missionary Society was consecrated bishop in 1864.'],
  ['British Conquest', 'Benin Expedition', 'e', 'The Oba of Benin who was exiled to Calabar after the British expedition of 1897 was', 'Ewuare', 'Esigie', 'Ovonramwen', 'Eweka II', 'C', 'After the British captured Benin City in 1897, Oba Ovonramwen was deposed and exiled to Calabar, where he died in 1914.'],

  // Colonial rule
  ['Colonial Administration in Nigeria', 'Indirect Rule', 'm', 'Indirect rule worked best in Northern Nigeria mainly because the region had', 'many Western-educated elites', 'an existing centralised system of administration and taxation', 'no traditional rulers', 'a large European settler population', 'B', 'The emirates already had organised administration, courts and taxation, which the British used to govern through the emirs.'],
  ['Colonial Administration in Nigeria', 'Indirect Rule', 'm', 'The Aba Women\'s Riot of 1929 was sparked mainly by', 'rumours that women were to be taxed', 'the amalgamation of 1914', 'the introduction of the Richards Constitution', 'the deportation of Jaja', 'A', 'Fear that the tax imposed on men in 1928 would be extended to women triggered protests against warrant chiefs in Eastern Nigeria.'],
  ['Colonial Economy', 'Cash Crops and Marketing Boards', 'm', 'The main function of the commodity marketing boards set up in colonial Nigeria was to', 'build railways', 'collect poll tax', 'train farmers abroad', 'buy export crops from farmers at fixed prices', 'D', 'Marketing boards bought crops such as cocoa and groundnuts from farmers at fixed prices and sold them abroad.'],
  ['Nationalism', 'Political Parties', 'e', 'The first political party in Nigeria, formed in 1923 by Herbert Macaulay, was the', 'National Council of Nigeria and the Cameroons', 'Nigerian National Democratic Party', 'Action Group', 'Northern People\'s Congress', 'B', 'Herbert Macaulay founded the NNDP in 1923 to contest the elective seats created by the Clifford Constitution.'],
  ['Nationalism', 'Nationalist Movements', 'h', 'The Nigerian Youth Movement of 1936 grew out of the', 'Egbe Omo Oduduwa', 'West African Students\' Union', 'Lagos Youth Movement', 'Northern People\'s Congress', 'C', 'The Lagos Youth Movement, formed in 1934, was renamed the Nigerian Youth Movement in 1936.'],
  ['Constitutional Development', 'Clifford Constitution', 'e', 'The elective principle was first introduced in Nigeria by the', 'Clifford Constitution of 1922', 'Richards Constitution of 1946', 'Macpherson Constitution of 1951', 'Lyttelton Constitution of 1954', 'A', 'The Clifford Constitution provided for elected members from Lagos and Calabar in the Legislative Council.'],
  ['Constitutional Development', 'Richards Constitution', 'm', 'The constitution that divided Nigeria into three regions, each with a regional House of Assembly, was the', 'Clifford Constitution', 'Richards Constitution', 'Macpherson Constitution', 'Independence Constitution', 'B', 'The Richards Constitution of 1946 introduced regionalism with the Northern, Western and Eastern Regions.'],
  ['Constitutional Development', 'Macpherson Constitution', 'h', 'Under the Macpherson Constitution of 1951, the central executive body was the', 'Federal Executive Council', 'Native Authority', 'Council of Ministers', 'Privy Council', 'C', 'The Macpherson Constitution created a Council of Ministers at the centre, which included Nigerian ministers.'],

  // Nigeria since independence
  ['The First Republic', 'Republican Constitution', 'e', 'Nigeria became a republic on', '1 October 1960', '15 January 1966', '1 October 1963', '1 October 1979', 'C', 'Nigeria became a republic on 1 October 1963, with Nnamdi Azikiwe as its first President.'],
  ['The First Republic', 'Crises of the First Republic', 'm', 'The Western Region crisis of 1962 arose mainly from a split within the', 'Northern People\'s Congress', 'Action Group', 'Nigerian Youth Movement', 'United Middle Belt Congress', 'B', 'A leadership dispute between Obafemi Awolowo and Samuel Akintola split the Action Group and led to a state of emergency in the Western Region.'],
  ['Military Rule and the Civil War', 'Nigerian Civil War', 'm', 'The meeting held in Ghana in January 1967 in an attempt to resolve the Nigerian crisis produced the', 'Lancaster House Agreement', 'Treaty of Lagos', 'Kampala Declaration', 'Aburi Accord', 'D', 'Federal and Eastern leaders met at Aburi, Ghana, in January 1967, but disagreement over the accord\'s meaning led towards war.'],
  ['Military Rule and the Civil War', 'Military Regimes', 'm', 'The number of states in Nigeria was increased from 12 to 19 in 1976 by the government of', 'Yakubu Gowon', 'Olusegun Obasanjo', 'Ibrahim Babangida', 'Murtala Mohammed', 'D', 'The Murtala Mohammed regime created seven new states in February 1976, raising the number to 19.'],
  ['The Second Republic', '1979 Constitution', 'e', 'The 1979 Constitution replaced the parliamentary system of government with the', 'presidential system', 'monarchical system', 'confederal system', 'one-party system', 'A', 'The 1979 Constitution introduced an executive presidential system, and Shehu Shagari became the first executive President.'],
  ['Transition Programmes and the Fourth Republic', 'Transition Programmes', 'm', 'The presidential election of 12 June 1993 was annulled by the government of', 'Sani Abacha', 'Ernest Shonekan', 'Ibrahim Babangida', 'Abdulsalami Abubakar', 'C', 'The Babangida administration annulled the 12 June 1993 election, which ended its transition programme in crisis.'],
  ['Transition Programmes and the Fourth Republic', 'Fourth Republic', 'e', 'Nigeria\'s Fourth Republic began on', '1 October 1960', '1 October 1979', '12 June 1993', '29 May 1999', 'D', 'The Fourth Republic began on 29 May 1999, when the military handed power to an elected civilian government.'],
  ['Nigerian Foreign Policy', 'Peacekeeping', 'h', 'The ECOWAS Monitoring Group (ECOMOG), in which Nigeria played the leading role, was first deployed in 1990 to', 'Ghana', 'Liberia', 'Chad', 'Senegal', 'B', 'ECOMOG was first sent to Liberia in 1990 during its civil war, with Nigeria providing most of the troops and funding.'],

  // Africa and the wider world
  ['Western Sudanese Empires', 'Mali Empire', 'm', 'The Mali ruler famous for his lavish pilgrimage to Mecca in 1324 was', 'Sundiata Keita', 'Sunni Ali', 'Askia Muhammad', 'Mansa Musa', 'D', 'Mansa Musa\'s pilgrimage of 1324 made Mali famous for its wealth in gold.'],
  ['Western Sudanese Empires', 'Songhai Empire', 'h', 'The Songhai Empire collapsed after its defeat at the battle of Tondibi in 1591 by an army from', 'Morocco', 'Borno', 'Portugal', 'Mali', 'A', 'A Moroccan army armed with firearms defeated Songhai at Tondibi in 1591.'],
  ['Trans-Saharan Trade', 'Trade Items and Routes', 'e', 'In the trans-Saharan trade, gold from West Africa was exchanged mainly for', 'cocoa', 'palm oil', 'salt', 'rubber', 'C', 'Salt from Saharan mines such as Taghaza was carried south and traded for West African gold.'],
  ['The Mfecane', 'Rise of the Zulu', 'e', 'The Mfecane in Southern Africa was set off largely by the rise of the Zulu under', 'Moshoeshoe', 'Shaka', 'Cetshwayo', 'Mzilikazi', 'B', 'Shaka\'s military expansion in the early 19th century caused the wars and migrations known as the Mfecane.'],
  ['Scramble and Partition of Africa', 'Berlin Conference', 'h', 'The principle adopted at the Berlin Conference of 1884-85 to validate a European power\'s claim to African territory was', 'indirect rule', 'assimilation', 'self-determination', 'effective occupation', 'D', 'The conference required a power to show effective occupation of the coastal territory it claimed.'],
  ['Decolonisation', 'Independence of African States', 'e', 'The Gold Coast became independent as Ghana in 1957 under the leadership of', 'Kwame Nkrumah', 'Jomo Kenyatta', 'Julius Nyerere', 'Sekou Toure', 'A', 'Kwame Nkrumah led the Gold Coast to independence as Ghana on 6 March 1957.'],
  ['Apartheid in South Africa', 'Apartheid Policy', 'm', 'Apartheid became official policy in South Africa after the 1948 election victory of the', 'African National Congress', 'National Party', 'Pan Africanist Congress', 'Inkatha Freedom Party', 'B', 'The National Party won the 1948 election and made racial segregation (apartheid) law.'],
  ['African Organisations', 'OAU and AU', 'e', 'The Organisation of African Unity was founded in 1963 in', 'Accra', 'Lagos', 'Addis Ababa', 'Cairo', 'C', 'The OAU was founded on 25 May 1963 in Addis Ababa, Ethiopia.'],
  ['African Organisations', 'ECOWAS', 'm', 'ECOWAS was established by the Treaty of Lagos signed in', '1959', '1963', '1975', '1981', 'C', 'The Economic Community of West African States was set up by the Treaty of Lagos on 28 May 1975.'],
];

export const CIVIC_OUTLINE: Outline = [
  ['Values', [
    ['Moral Values', ['Honesty', 'Integrity', 'Discipline', 'Cooperation']],
  ]],
  ['Citizenship', [
    ['Citizenship', ['Acquisition of Citizenship', 'Duties and Obligations of Citizens']],
    ['Nationalism and National Consciousness', ['Patriotism', 'National Symbols', 'National Consciousness']],
  ]],
  ['Human Rights and the Rule of Law', [
    ['Human Rights', ['UDHR', 'Fundamental Rights in the Constitution', 'Limitations of Rights']],
    ['Rule of Law', ['Features of Rule of Law', 'Limitations of Rule of Law']],
  ]],
  ['Governance', [
    ['Democracy', ['Features of Democracy', 'Representative Government', 'Elections']],
    ['The Constitution', ['Types of Constitution', 'Supremacy of the Constitution']],
    ['Public Service', ['Features of the Civil Service', 'Accountability Institutions']],
  ]],
  ['Social Issues', [
    ['Drug and Substance Abuse', ['Meaning and Effects', 'Agencies']],
    ['Human Trafficking', ['Causes', 'NAPTIP']],
    ['Cultism', ['Effects of Cultism']],
    ['HIV/AIDS', ['Facts about HIV/AIDS']],
  ]],
  ['Participation and Responsible Living', [
    ['Civil Society and Popular Participation', ['Civil Society Organisations', 'Political Apathy']],
    ['Traffic Regulations', ['Road Signs and Rules', 'FRSC']],
    ['Responsible Parenthood', ['Family Planning and Roles of Parents']],
    ['Interpersonal Relationships', ['Relationship Skills']],
  ]],
];

export const CIVIC_ROWS: Row[] = [
  // Values
  ['Moral Values', 'Honesty', 'e', 'A student who returns excess change mistakenly given by a trader is showing', 'honesty', 'cooperation', 'courage', 'tolerance', 'A', 'Returning what does not belong to you is an act of honesty.'],
  ['Moral Values', 'Integrity', 'm', 'Integrity is best described as', 'obeying rules only when one is being watched', 'consistently sticking to sound moral principles', 'being popular among one\'s peers', 'acquiring wealth quickly', 'B', 'A person of integrity holds to sound moral principles whether or not anyone is watching.'],
  ['Moral Values', 'Discipline', 'e', 'The ability to control one\'s behaviour in line with accepted rules is known as', 'apathy', 'patriotism', 'discipline', 'tolerance', 'C', 'Discipline is self-control and orderly conduct in keeping with rules.'],
  ['Moral Values', 'Cooperation', 'e', 'Residents working together to clear a blocked drainage in their community are showing', 'rivalry', 'dependence', 'apathy', 'cooperation', 'D', 'Cooperation means working together to achieve a common goal.'],

  // Citizenship
  ['Citizenship', 'Duties and Obligations of Citizens', 'e', 'Which of the following is a duty of a Nigerian citizen?', 'Right to life', 'Freedom of movement', 'Payment of taxes', 'Right to fair hearing', 'C', 'Paying taxes is a civic duty; the other options are rights the citizen enjoys.'],
  ['Citizenship', 'Acquisition of Citizenship', 'm', 'Which of the following is NOT a means of acquiring Nigerian citizenship under the 1999 Constitution?', 'Birth', 'Registration', 'Naturalisation', 'Employment in Nigeria', 'D', 'The Constitution recognises citizenship by birth, registration and naturalisation; working in Nigeria does not by itself confer citizenship.'],
  ['Citizenship', 'Acquisition of Citizenship', 'h', 'Under the 1999 Constitution, a foreign woman who is married to a Nigerian citizen may become a citizen by', 'birth', 'registration', 'naturalisation', 'honorary award', 'B', 'Section 26 allows a woman who is or has been married to a citizen of Nigeria to apply for citizenship by registration.'],
  ['Nationalism and National Consciousness', 'National Symbols', 'e', 'The colours of the Nigerian national flag are', 'green, white, green', 'green, yellow, green', 'white, green, white', 'red, white, green', 'A', 'The flag has two vertical green bands, standing for agriculture, separated by a white band standing for peace and unity.'],
  ['Nationalism and National Consciousness', 'National Symbols', 'h', 'On the Nigerian coat of arms, the wavy white Y-shaped band on the black shield represents', 'peace and unity', 'the Rivers Niger and Benue', 'the national highways', 'the Atlantic coastline', 'B', 'The Y-shaped band stands for the Niger and Benue rivers, which meet at Lokoja; the black shield represents Nigeria\'s fertile soil.'],
  ['Nationalism and National Consciousness', 'National Consciousness', 'm', 'The National Youth Service Corps scheme was established in 1973 mainly to', 'provide cheap labour for private firms', 'train graduates for the armed forces', 'promote national unity and integration', 'replace the civil service', 'C', 'The NYSC posts young graduates outside their home states to foster national unity after the civil war.'],
  ['Nationalism and National Consciousness', 'Patriotism', 'e', 'A citizen\'s love for their country and willingness to serve it is called', 'patriotism', 'nepotism', 'tribalism', 'apathy', 'A', 'Patriotism is love of and loyalty to one\'s country.'],

  // Human rights and rule of law
  ['Human Rights', 'UDHR', 'e', 'The Universal Declaration of Human Rights was adopted by the United Nations General Assembly in', '1945', '1948', '1960', '1966', 'B', 'The UN General Assembly adopted the UDHR on 10 December 1948.'],
  ['Human Rights', 'UDHR', 'm', 'Human Rights Day, which marks the adoption of the Universal Declaration of Human Rights, is observed every year on', '1 October', '12 June', '24 October', '10 December', 'D', 'Human Rights Day is 10 December, the date the UDHR was adopted in 1948.'],
  ['Human Rights', 'Fundamental Rights in the Constitution', 'h', 'The fundamental human rights of Nigerians are contained in which chapter of the 1999 Constitution?', 'Chapter II', 'Chapter III', 'Chapter IV', 'Chapter VI', 'C', 'Chapter IV (sections 33 to 46) sets out fundamental rights; Chapter II contains the Fundamental Objectives and Directive Principles of State Policy.'],
  ['Human Rights', 'Fundamental Rights in the Constitution', 'm', 'Which of the following is a fundamental human right guaranteed by the 1999 Constitution?', 'Right to free housing', 'Right to personal liberty', 'Right to paid employment', 'Right to free university education', 'B', 'The right to personal liberty is guaranteed in Chapter IV; housing, jobs and free education are not enforceable fundamental rights.'],
  ['Human Rights', 'Fundamental Rights in the Constitution', 'h', 'The Fundamental Objectives and Directive Principles of State Policy in Chapter II of the 1999 Constitution are generally', 'enforceable in any court', 'applicable only to the military', 'suspended during elections', 'non-justiciable', 'D', 'By section 6(6)(c), courts generally cannot enforce Chapter II, so its provisions are described as non-justiciable.'],
  ['Human Rights', 'Limitations of Rights', 'm', 'Which of the following can lawfully limit some fundamental human rights in Nigeria?', 'A declared state of emergency', 'The wish of a community leader', 'A directive of a political party', 'A private company\'s policy', 'A', 'The Constitution allows some rights to be restricted by law for reasons such as public safety and during a period of emergency.'],
  ['Rule of Law', 'Features of Rule of Law', 'm', 'The concept of the rule of law was popularised by the British jurist', 'John Locke', 'Montesquieu', 'A. V. Dicey', 'Karl Marx', 'C', 'A. V. Dicey set out the principles of the rule of law in his 1885 work on the English constitution.'],
  ['Rule of Law', 'Features of Rule of Law', 'e', 'Which of the following is a principle of the rule of law?', 'Supremacy of the ruling party', 'Equality before the law', 'Detention without trial', 'Rule by decree', 'B', 'Under the rule of law, everyone, including government officials, is equal before the law.'],
  ['Rule of Law', 'Limitations of Rule of Law', 'h', 'The immunity clause in section 308 of the 1999 Constitution is seen as a limitation to the rule of law because it', 'allows citizens to sue the government', 'gives courts power to review laws', 'guarantees equality before the law', 'shields the President, Vice-President, Governors and Deputy Governors from civil and criminal proceedings while in office', 'D', 'Section 308 protects these officers from being sued or prosecuted while in office, which departs from equality before the law.'],

  // Governance
  ['Democracy', 'Features of Democracy', 'e', 'The definition of democracy as "government of the people, by the people, for the people" is credited to', 'Abraham Lincoln', 'Winston Churchill', 'Aristotle', 'Nnamdi Azikiwe', 'A', 'Abraham Lincoln used these words in his Gettysburg Address of 1863.'],
  ['Democracy', 'Representative Government', 'm', 'In a representative democracy, citizens take part in government mainly through', 'hereditary rulers', 'elected representatives', 'military councils', 'traditional oracles', 'B', 'Citizens elect representatives who make laws and decisions on their behalf.'],
  ['Democracy', 'Elections', 'e', 'The body responsible for conducting federal elections in Nigeria is the', 'Nigeria Police Force', 'National Assembly', 'Independent National Electoral Commission', 'Code of Conduct Bureau', 'C', 'INEC organises and conducts federal elections in Nigeria.'],
  ['Democracy', 'Elections', 'm', 'Under the 1999 Constitution, the minimum age for a Nigerian citizen to vote is', '16 years', '18 years', '21 years', '25 years', 'B', 'The Constitution gives every citizen who has reached 18 years the right to be registered as a voter.'],
  ['The Constitution', 'Types of Constitution', 'm', 'Which of the following countries has an unwritten constitution, one not contained in a single document?', 'United States', 'Nigeria', 'United Kingdom', 'Ghana', 'C', 'The United Kingdom\'s constitution is drawn from statutes, conventions and court decisions rather than one document.'],
  ['The Constitution', 'Types of Constitution', 'm', 'A constitution that requires a special and difficult procedure for amendment is described as', 'flexible', 'unitary', 'unwritten', 'rigid', 'D', 'A rigid constitution cannot be amended by an ordinary law-making process.'],
  ['The Constitution', 'Supremacy of the Constitution', 'h', 'According to section 1(3) of the 1999 Constitution, any other law that is inconsistent with the Constitution is', 'valid if passed by the National Assembly', 'void to the extent of the inconsistency', 'superior to the Constitution', 'suspended for six months', 'B', 'Section 1(3) states that the Constitution prevails and the inconsistent law is void to the extent of the inconsistency.'],
  ['Public Service', 'Features of the Civil Service', 'm', 'Which of the following is NOT a feature of the civil service?', 'Partisanship', 'Permanence', 'Anonymity', 'Political neutrality', 'A', 'Civil servants are expected to be politically neutral, so partisanship is not a feature of the service.'],
  ['Public Service', 'Accountability Institutions', 'm', 'The body to which public officers in Nigeria declare their assets is the', 'Code of Conduct Bureau', 'Public Complaints Commission', 'Independent National Electoral Commission', 'Federal Character Commission', 'A', 'The Code of Conduct Bureau receives and keeps the asset declarations of public officers.'],
  ['Public Service', 'Accountability Institutions', 'h', 'The Nigerian institution that performs the role of an ombudsman by investigating citizens\' complaints against public officials is the', 'Code of Conduct Tribunal', 'Federal Civil Service Commission', 'Public Complaints Commission', 'National Population Commission', 'C', 'The Public Complaints Commission is Nigeria\'s ombudsman, looking into complaints of injustice by public officials and bodies.'],

  // Social issues
  ['Drug and Substance Abuse', 'Agencies', 'e', 'The agency mainly responsible for fighting illicit drug trafficking in Nigeria is the', 'National Agency for the Prohibition of Trafficking in Persons', 'National Drug Law Enforcement Agency', 'Federal Road Safety Corps', 'Independent National Electoral Commission', 'B', 'The NDLEA enforces the laws against the production, trafficking and use of illicit drugs.'],
  ['Drug and Substance Abuse', 'Meaning and Effects', 'e', 'Which of the following is a likely effect of drug abuse?', 'Improved academic performance', 'Better health', 'Mental disorder', 'Increased savings', 'C', 'Drug abuse can damage the brain and lead to mental disorders.'],
  ['Drug and Substance Abuse', 'Meaning and Effects', 'm', 'Drug abuse is best defined as', 'taking drugs exactly as prescribed by a doctor', 'the use of drugs in ways not medically approved or prescribed', 'storing drugs in a cool, dry place', 'buying drugs from a licensed pharmacy', 'B', 'Drug abuse is the use of a drug for non-medical purposes or in a way not prescribed.'],
  ['Human Trafficking', 'NAPTIP', 'h', 'The National Agency for the Prohibition of Trafficking in Persons (NAPTIP) was established in', '1988', '1999', '2003', '2011', 'C', 'NAPTIP was set up under the Trafficking in Persons law of 2003.'],
  ['Human Trafficking', 'Causes', 'e', 'Which of the following is a major cause of human trafficking?', 'Poverty', 'Free education', 'Strong law enforcement', 'Adequate employment', 'A', 'Poverty makes people vulnerable to traffickers who promise jobs or a better life.'],
  ['Cultism', 'Effects of Cultism', 'm', 'Which of the following is a consequence of cultism in tertiary institutions?', 'Improved security on campus', 'Higher quality of graduates', 'Better student-staff relations', 'Disruption of the academic calendar', 'D', 'Cult violence often leads to closure of schools and disruption of academic activities.'],
  ['HIV/AIDS', 'Facts about HIV/AIDS', 'e', 'AIDS stands for', 'Acute Infection Disease Syndrome', 'Active Immune Disorder Symptom', 'Acquired Immune Deficiency Syndrome', 'Acquired Infection Deficiency Sickness', 'C', 'AIDS means Acquired Immune Deficiency Syndrome, the advanced stage of HIV infection.'],
  ['HIV/AIDS', 'Facts about HIV/AIDS', 'm', 'HIV damages the body mainly by attacking the', 'digestive system', 'immune system', 'skeletal system', 'respiratory system', 'B', 'HIV destroys CD4 cells, weakening the immune system so the body cannot fight infections well.'],

  // Participation and responsible living
  ['Civil Society and Popular Participation', 'Civil Society Organisations', 'm', 'Which of the following is an example of a civil society organisation?', 'Nigeria Labour Congress', 'Independent National Electoral Commission', 'Nigerian Army', 'The Senate', 'A', 'The NLC is a non-governmental body of workers; the others are arms or agencies of government.'],
  ['Civil Society and Popular Participation', 'Political Apathy', 'm', 'Political apathy refers to', 'active involvement in political campaigns', 'loyalty to a political party', 'the right to form political parties', 'lack of interest in political activities', 'D', 'Political apathy is indifference to politics, shown for example by not voting.'],
  ['Traffic Regulations', 'FRSC', 'h', 'The Federal Road Safety Commission was established in', '1976', '1988', '1999', '2011', 'B', 'The FRSC was created in 1988 to reduce road accidents and enforce traffic rules on Nigerian highways.'],
  ['Traffic Regulations', 'Road Signs and Rules', 'm', 'Under the Nigerian Highway Code, triangular road signs generally', 'give warnings', 'give orders', 'give information', 'mark parking spaces', 'A', 'Triangular signs warn of hazards ahead; circular signs give orders and rectangular signs give information.'],
  ['Traffic Regulations', 'Road Signs and Rules', 'e', 'A zebra crossing on a road is meant for', 'motorcycles to overtake', 'vehicles to park', 'pedestrians to cross', 'buses to pick up passengers', 'C', 'A zebra crossing marks a place where pedestrians may cross and drivers must give way.'],
  ['Responsible Parenthood', 'Family Planning and Roles of Parents', 'm', 'Family planning helps parents mainly to', 'have as many children as possible', 'have the number of children they can adequately care for', 'avoid sending children to school', 'depend on government for child care', 'B', 'Family planning lets parents space and limit births so they can provide properly for their children.'],
  ['Interpersonal Relationships', 'Relationship Skills', 'e', 'Which of the following skills most improves interpersonal relationships?', 'Effective communication', 'Gossip', 'Aggression', 'Selfishness', 'A', 'Clear and respectful communication builds understanding and trust between people.'],
];
