/**
 * MORE ORIGINAL JAMB-STYLE PRACTICE QUESTIONS FOR USE OF ENGLISH (added Dec 2026).
 * Written for this app in the UTME format. They are NOT official past questions and carry no year.
 * Row format: [topic, subtopic, difficulty, question, A, B, C, D, answer, explanation]
 */
import type { Row } from './questions-handwritten';

export const PASSAGE_MARKET = `When Mallam Sani opened his small provision shop in 1998, the street was little more than a dusty path leading to the railway station. Customers were few, and on some days he sold nothing at all. His friends advised him to move to the main market, where, they argued, the crowds would guarantee his success. Sani listened politely but stayed where he was.

He had noticed something his friends had missed: the town was growing towards the railway. Every month, a new house appeared along the path, and every new household needed salt, soap and kerosene. Rather than compete with dozens of traders in the crowded market, he chose to wait for the customers to come to him.

Twenty years later, the dusty path is a tarred road lined with shops, and Sani's store is the oldest and best known among them. Younger traders often ask him for the secret of his success. His answer is always the same: "Patience is not the same as doing nothing. While I waited, I learnt the needs of every family on this street."`;

export const ENGLISH_PASSAGE2_ROWS: Row[] = [
  ['Comprehension', 'Narration', 'e', 'Why did Sani\'s friends advise him to move to the main market?', 'The rent there was lower', 'They believed the crowds would bring him success', 'The railway station was about to close', 'His shop had been destroyed', 'B', 'The passage says his friends argued that "the crowds would guarantee his success."'],
  ['Comprehension', 'Exposition', 'm', 'Sani stayed on the street mainly because he', 'was afraid of competition', 'could not afford a shop in the market', 'had observed that the town was expanding towards the railway', 'wanted to be near his family', 'C', 'The second paragraph explains that he "had noticed ... the town was growing towards the railway."'],
  ['Comprehension', 'Description', 'e', 'The phrase "the dusty path is a tarred road" shows that the area has', 'become poorer', 'developed', 'been abandoned', 'flooded', 'B', 'A dusty path turning into a tarred road lined with shops is evidence of development.'],
  ['Comprehension', 'Argumentation/Persuasion', 'm', 'Sani\'s statement "Patience is not the same as doing nothing" suggests that', 'patient people are lazy', 'waiting can be useful if one keeps learning and preparing', 'traders should never take advice', 'success comes by chance', 'B', 'He adds that while he waited he "learnt the needs of every family", i.e. patience combined with effort.'],
  ['Comprehension', 'Exposition', 'h', 'Which of the following best describes Sani\'s approach to business?', 'Reckless', 'Far-sighted', 'Imitative', 'Indifferent', 'B', 'He looked ahead to where customers would be in future rather than following the crowd, so he was far-sighted.']
];

export const ENGLISH_EXTRA_ROWS: Row[] = [
  // Synonyms
  ['Synonyms', 'Words nearest in meaning', 'm', 'Choose the option nearest in meaning to the word in italics: The minister\'s explanation was <i>ambiguous</i>.', 'clear', 'unclear in meaning', 'lengthy', 'convincing', 'B', '"Ambiguous" means open to more than one interpretation, i.e. unclear in meaning.'],
  ['Synonyms', 'Words nearest in meaning', 'e', 'Choose the option nearest in meaning to the word in italics: The villagers were <i>jubilant</i> after the victory.', 'tired', 'joyful', 'worried', 'silent', 'B', '"Jubilant" means feeling or expressing great joy.'],
  ['Synonyms', 'Words nearest in meaning', 'h', 'Choose the option nearest in meaning to the word in italics: His <i>pragmatic</i> approach solved the problem quickly.', 'practical', 'emotional', 'theoretical', 'careless', 'A', 'A "pragmatic" approach deals with things sensibly and practically.'],
  ['Synonyms', 'Words nearest in meaning', 'm', 'Choose the option nearest in meaning to the word in italics: The two brothers were <i>reconciled</i> after years of quarrelling.', 'separated', 'made friends again', 'punished', 'compared', 'B', 'To be "reconciled" is to be restored to friendly relations.'],
  ['Synonyms', 'Words nearest in meaning', 'm', 'Choose the option nearest in meaning to the word in italics: The lecturer spoke at length on the <i>salient</i> points of the report.', 'minor', 'important', 'hidden', 'controversial', 'B', '"Salient" means most noticeable or important.'],
  // Antonyms
  ['Antonyms', 'Words opposite in meaning', 'm', 'Choose the option opposite in meaning to the word in italics: The proposal was greeted with <i>enthusiasm</i>.', 'eagerness', 'indifference', 'applause', 'anger', 'B', '"Enthusiasm" is intense interest; its opposite is "indifference" (lack of interest).'],
  ['Antonyms', 'Words opposite in meaning', 'e', 'Choose the option opposite in meaning to the word in italics: The water in the stream was <i>shallow</i>.', 'deep', 'dirty', 'cold', 'clear', 'A', 'The opposite of "shallow" is "deep".'],
  ['Antonyms', 'Words opposite in meaning', 'h', 'Choose the option opposite in meaning to the word in italics: The judge was known to be <i>lenient</i>.', 'kind', 'strict', 'wise', 'corrupt', 'B', '"Lenient" means merciful or tolerant; the opposite is "strict".'],
  ['Antonyms', 'Words opposite in meaning', 'm', 'Choose the option opposite in meaning to the word in italics: Her contribution to the debate was <i>relevant</i>.', 'useful', 'immaterial', 'brief', 'important', 'B', '"Relevant" means closely connected to the matter; "immaterial" means not relevant.'],
  ['Antonyms', 'Words opposite in meaning', 'm', 'Choose the option opposite in meaning to the word in italics: The prices of foodstuffs have <i>escalated</i> this year.', 'increased', 'fallen', 'stabilised', 'doubled', 'B', '"Escalated" means increased rapidly; the opposite is "fallen".'],
  // Concord, tense
  ['Mood, Tense, Aspect, Number, Agreement/Concord', 'Concord', 'm', 'The news about the floods ______ very disturbing.', 'are', 'were', 'is', 'have been', 'C', '"News" is an uncountable noun and takes a singular verb: "is".'],
  ['Mood, Tense, Aspect, Number, Agreement/Concord', 'Concord', 'h', 'The principal, together with his staff, ______ arrived for the ceremony.', 'have', 'has', 'are', 'were', 'B', 'Phrases introduced by "together with" do not change the number of the subject. "The principal" is singular, so "has".'],
  ['Mood, Tense, Aspect, Number, Agreement/Concord', 'Concord', 'm', 'Mathematics ______ my favourite subject in secondary school.', 'were', 'was', 'are', 'have been', 'B', 'Names of subjects ending in -s, such as mathematics and physics, are singular: "was".'],
  ['Mood, Tense, Aspect, Number, Agreement/Concord', 'Tense', 'e', 'I ______ in Kaduna since 2019.', 'live', 'am living', 'have lived', 'lived', 'C', 'An action that began in the past and continues to the present, with "since", takes the present perfect: "have lived".'],
  ['Mood, Tense, Aspect, Number, Agreement/Concord', 'Tense', 'm', 'If you had told me earlier, I ______ you.', 'will help', 'would help', 'would have helped', 'had helped', 'C', 'A third conditional (unreal past) takes "had + past participle" in the if-clause and "would have + past participle" in the main clause.'],
  // Word classes
  ['Word Classes and Their Functions', 'Prepositions', 'm', 'The students were warned to abstain ______ alcohol.', 'with', 'from', 'of', 'against', 'B', 'The correct collocation is "abstain from".'],
  ['Word Classes and Their Functions', 'Prepositions', 'e', 'She has been ill ______ last Monday.', 'for', 'from', 'since', 'on', 'C', '"Since" is used with a point in time (last Monday); "for" is used with a period of time.'],
  ['Word Classes and Their Functions', 'Pronouns', 'm', 'Between you and ______, the plan will not work.', 'I', 'me', 'myself', 'mine', 'B', 'After a preposition ("between"), the object pronoun is required: "between you and me".'],
  ['Word Classes and Their Functions', 'Pronouns', 'm', 'It was ______ who broke the window, not his brother.', 'him', 'he', 'his', 'himself', 'B', 'In formal English the complement of "to be" takes the subject form: "It was he who..."'],
  ['Word Classes and Their Functions', 'Conjunctions', 'm', 'He failed the examination ______ he studied very hard.', 'because', 'although', 'unless', 'so that', 'B', 'The two ideas contrast (studied hard but failed), so the concessive conjunction "although" fits.'],
  ['Word Classes and Their Functions', 'Adjectives', 'h', 'Choose the option with the correct order of adjectives: She bought a ______ bag.', 'leather small black', 'black small leather', 'small black leather', 'leather black small', 'C', 'English adjective order is size, then colour, then material: "small black leather".'],
  // Clauses
  ['Clause and Sentence Patterns', 'Clauses', 'h', 'In the sentence "The boy who won the prize is my cousin", the clause "who won the prize" is', 'a noun clause', 'an adverbial clause', 'an adjectival clause', 'a main clause', 'C', 'It describes the noun "boy", so it is an adjectival (relative) clause.'],
  ['Clause and Sentence Patterns', 'Clauses', 'h', 'In the sentence "I do not know where he lives", the clause "where he lives" functions as', 'subject of the verb', 'object of the verb "know"', 'adverb of place', 'adjective qualifying "I"', 'B', 'It answers "know what?", so it is a noun clause acting as the object of "know".'],
  ['Clause and Sentence Patterns', 'Word order', 'm', 'Choose the correct sentence.', 'Hardly had he arrived when the rain started.', 'Hardly he had arrived when the rain started.', 'Hardly had he arrived than the rain started.', 'He had hardly arrived than the rain started.', 'A', 'When a sentence begins with "hardly", the subject and auxiliary are inverted ("had he"), and "hardly" pairs with "when", not "than".'],
  // Idioms and figurative usage
  ['Ordinary Usage, Figurative Usage and Idiomatic Expressions', 'Idioms', 'm', 'The manager told the staff to <i>bury the hatchet</i>. This means they should', 'hide their tools', 'stop quarrelling and make peace', 'work harder', 'keep a secret', 'B', '"Bury the hatchet" means to end a quarrel and become friendly again.'],
  ['Ordinary Usage, Figurative Usage and Idiomatic Expressions', 'Idioms', 'm', 'Musa is always <i>blowing his own trumpet</i>. This means Musa', 'plays music loudly', 'boasts about himself', 'complains a lot', 'speaks the truth', 'B', 'To "blow one\'s own trumpet" is to boast about one\'s achievements.'],
  ['Ordinary Usage, Figurative Usage and Idiomatic Expressions', 'Idioms', 'h', 'The opposition\'s promises were dismissed as <i>pie in the sky</i>. This means the promises were', 'generous', 'unrealistic', 'carefully planned', 'popular', 'B', '"Pie in the sky" describes something pleasant that is very unlikely to happen.'],
  ['Ordinary Usage, Figurative Usage and Idiomatic Expressions', 'Figurative usage', 'm', '"The classroom was a zoo when the teacher stepped out." The figure of speech used is', 'simile', 'metaphor', 'hyperbole', 'personification', 'B', 'The classroom is said to BE a zoo, a direct comparison without "like" or "as", which is a metaphor.'],
  ['Ordinary Usage, Figurative Usage and Idiomatic Expressions', 'Collocation', 'e', 'The police have launched an investigation and promised to ______ no stone unturned.', 'leave', 'turn', 'keep', 'throw', 'A', 'The fixed expression is "leave no stone unturned", meaning to try every possible means.'],
  // Spelling, punctuation
  ['Punctuation and Spelling', 'Spelling', 'm', 'Choose the correctly spelt word.', 'occurence', 'occurrence', 'ocurrence', 'occurrance', 'B', '"Occurrence" has double "c", double "r" and ends in "-ence".'],
  ['Punctuation and Spelling', 'Spelling', 'm', 'Choose the correctly spelt word.', 'priviledge', 'privilege', 'privelege', 'privilage', 'B', '"Privilege" has no "d" and is spelt p-r-i-v-i-l-e-g-e.'],
  // Oral forms
  ['Vowels', 'Diphthongs', 'm', 'Choose the word that has the same vowel sound as the one in <i>boy</i>.', 'buy', 'voice', 'bowl', 'bough', 'B', '"Boy" has the diphthong /ɔɪ/, as in "voice". "Buy" has /aɪ/, "bowl" /əʊ/ and "bough" /aʊ/.'],
  ['Vowels', 'Monophthongs', 'h', 'Choose the word that has a different vowel sound from the others.', 'food', 'rule', 'good', 'shoe', 'C', '"Good" has the short /ʊ/. "Food", "rule" and "shoe" all have the long /uː/.'],
  ['Consonants', 'Consonant clusters', 'm', 'In which of the following words is the letter "b" silent?', 'rubber', 'doubt', 'number', 'bribe', 'B', 'In "doubt" /daʊt/ the "b" is not pronounced.'],
  ['Consonants', 'Single consonants', 'm', 'Which of the following words contains the sound /ʒ/?', 'measure', 'mission', 'judge', 'chess', 'A', '"Measure" is /ˈmeʒə/. "Mission" has /ʃ/, "judge" /dʒ/ and "chess" /tʃ/.'],
  ['Word Stress', 'Monosyllabic and polysyllabic words', 'h', 'Choose the word that is stressed on the third syllable.', 'educate', 'information', 'photograph', 'beautiful', 'B', 'in-for-MA-tion is stressed on the third syllable. The others are stressed on the first.'],
  ['Rhymes', 'Words that rhyme', 'm', 'Choose the word that rhymes with <i>height</i>.', 'weight', 'eight', 'kite', 'heat', 'C', '"Height" is /haɪt/ and rhymes with "kite" /kaɪt/. "Weight" and "eight" have /eɪ/.']
];
