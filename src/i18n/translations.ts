import type { BilingualText } from '../types/dsa';

export const UI_TEXT = {
  brandName: 'DSA MASTERY',
  tagline: {
    en: 'Learn DSA from Zero. Build Logic. Become Interview Ready.',
    te: 'సున్నా నుండి DSA నేర్చుకోండి. Logic నిర్మించుకోండి. Interview కు సిద్ధంగా ఉండండి.',
  },
  nav: {
    home: { en: 'Home', te: 'హోమ్' },
    learn: { en: 'Learn DSA', te: 'DSA నేర్చుకోండి' },
    striver: { en: 'Striver A2Z Sheet', te: 'Striver A2Z షీట్' },
    interview: { en: 'Interview Prep', te: 'ఇంటర్వ్యూ తయారీ' },
    visualizer: { en: 'DSA Visualizer', te: 'DSA విజువలైజర్' },
    practice: { en: 'Practice', te: 'ప్రాక్టీస్' },
    progress: { en: 'My Progress', te: 'నా ప్రగతి' },
    notes: { en: 'Notes', te: 'నోట్స్' },
  },
  hero: {
    heading: {
      en: 'Master DSA from Beginner to Interview Ready.',
      te: 'Beginner స్థాయి నుండి Interview Ready వరకు DSA ను పూర్తిగా నేర్చుకోండి.',
    },
    description: {
      en: 'Everything you need to learn Data Structures and Algorithms — complete theory, visual explanations, coding problems, optimized C++ solutions, and interview preparation in one place.',
      te: 'Data Structures మరియు Algorithms నేర్చుకోవడానికి మీకు కావాల్సినవన్నీ — పూర్తి theory, visual వివరణలు, coding problems, optimized C++ solutions, మరియు interview తయారీ అన్నీ ఒకే చోట.',
    },
    startLearning: { en: 'Start Learning DSA', te: 'DSA నేర్చుకోవడం ప్రారంభించండి' },
    exploreStriver: { en: 'Explore Striver A2Z', te: 'Striver A2Z చూడండి' },
    practiceProblems: { en: 'Practice Problems', te: 'Problems ప్రాక్టీస్ చేయండి' },
  },
  common: {
    searchPlaceholder: {
      en: 'Search problems, topics, algorithms, companies...',
      te: 'Problems, topics, algorithms, companies వెతకండి...',
    },
    englishOnlyNotice: {
      en: 'This section is currently available in English.',
      te: 'ఈ విభాగం ప్రస్తుతం English లో మాత్రమే అందుబాటులో ఉంది (తెలుగు అనువాదం త్వరలో).',
    },
    completed: { en: 'Completed', te: 'పూర్తయింది' },
    pending: { en: 'Pending', te: 'పెండింగ్' },
    revision: { en: 'Revision', te: 'రివిజన్' },
    markCompleted: { en: 'Mark Completed', te: 'పూర్తయినట్లు గుర్తించండి' },
    markPending: { en: 'Mark Pending', te: 'పెండింగ్‌గా గుర్తించండి' },
    markRevision: { en: 'Mark for Revision', te: 'రివిజన్ కోసం గుర్తించండి' },
    easy: { en: 'Easy', te: 'సులభం (Easy)' },
    medium: { en: 'Medium', te: 'మధ్యస్థం (Medium)' },
    hard: { en: 'Hard', te: 'కష్టం (Hard)' },
    copyCode: { en: 'Copy Code', te: 'Code కాపీ చేయండి' },
    copied: { en: 'Copied!', te: 'కాపీ అయింది!' },
    backToTopic: { en: 'Back to Topic', te: 'Topic కు తిరిగి వెళ్ళండి' },
    prevProblem: { en: 'Previous Problem', te: 'మునుపటి Problem' },
    nextProblem: { en: 'Next Problem', te: 'తదుపరి Problem' },
    saveNotes: { en: 'Save Notes', te: 'నోట్స్ సేవ్ చేయండి' },
    personalNotes: { en: 'Personal Notes', te: 'వ్యక్తిగత నోట్స్' },
    totalTopics: { en: 'Total Topics', te: 'మొత్తం Topics' },
    totalProblems: { en: 'Total Problems', te: 'మొత్తం Problems' },
    completedProblems: { en: 'Completed Problems', te: 'పూర్తయిన Problems' },
    learningProgress: { en: 'Learning Progress', te: 'అభ్యాస ప్రగతి' },
  },
  sections: {
    problemStatement: { en: 'Problem Statement', te: 'సమస్య వివరణ (Problem Statement)' },
    prerequisites: { en: 'Concept Prerequisites', te: 'ముందుగా తెలియాల్సిన Concepts' },
    bruteForce: { en: 'Brute Force Approach', te: 'Brute Force విధానం' },
    betterApproach: { en: 'Better Approach', te: 'మెరుగైన విధానం (Better Approach)' },
    optimalApproach: { en: 'Optimal Approach', te: 'అత్యుత్తమ విధానం (Optimal Approach)' },
    codeExplanation: { en: 'C++ Code Explanation', te: 'C++ Code వివరణ' },
    dryRun: { en: 'Step-by-Step Dry Run', te: 'దశలవారీ Dry Run' },
    complexity: { en: 'Complexity Analysis', te: 'Complexity విశ్లేషణ' },
    interviewPrep: { en: 'Interview Preparation', te: 'Interview తయారీ' },
    intuition: { en: 'Intuition', te: 'ఆలోచన (Intuition)' },
    logic: { en: 'Logic', te: 'తర్కం (Logic)' },
    algorithm: { en: 'Algorithm', te: 'అల్గోరిథం' },
    timeComplexity: { en: 'Time Complexity', te: 'Time Complexity' },
    spaceComplexity: { en: 'Space Complexity', te: 'Space Complexity' },
    limitations: { en: 'Limitations', te: 'పరిమితులు' },
  },
} as const;

export const TECHNICAL_GLOSSARY: Array<{
  term: string;
  en: string;
  te: string;
}> = [
  {
    term: 'Array',
    en: 'A collection of elements of the same data type stored in contiguous memory locations.',
    te: 'ఒకే data type కు చెందిన multiple elements ను వరుస memory locations లో store చేసే data structure.',
  },
  {
    term: 'Pointer',
    en: 'A variable that stores the memory address of another variable.',
    te: 'మరొక variable యొక్క memory address ను store చేసే variable.',
  },
  {
    term: 'Recursion',
    en: 'A technique where a function calls itself on a smaller subproblem until reaching a base case.',
    te: 'ఒక function తనను తాను చిన్న subproblem పై call చేసుకుంటూ base case చేరుకునే పద్ధతి.',
  },
  {
    term: 'Time Complexity',
    en: 'A measure of how the number of operations grows as the input size n increases.',
    te: 'Input size n పెరిగేకొద్దీ operations సంఖ్య ఎలా పెరుగుతుందో కొలిచే కొలమానం.',
  },
  {
    term: 'Space Complexity',
    en: 'The total extra memory (auxiliary space) and input memory used by an algorithm.',
    te: 'ఒక algorithm అమలు కావడానికి ఉపయోగించే అదనపు memory (auxiliary space) మరియు మొత్తం memory.',
  },
  {
    term: 'Stack',
    en: 'A linear data structure following LIFO (Last In, First Out) order.',
    te: 'LIFO (చివరగా వచ్చినది మొదటగా బయటకు) నియమాన్ని పాటించే linear data structure.',
  },
  {
    term: 'Queue',
    en: 'A linear data structure following FIFO (First In, First Out) order.',
    te: 'FIFO (మొదట వచ్చినది మొదటగా బయటకు) నియమాన్ని పాటించే linear data structure.',
  },
  {
    term: 'Linked List',
    en: 'A sequence of nodes where each node holds data and a pointer to the next node.',
    te: 'ప్రతి node లో data మరియు తదుపరి node యొక్క address (pointer) ఉండే గొలుసు లాంటి data structure.',
  },
  {
    term: 'Binary Tree',
    en: 'A hierarchical structure where each node has at most two children (left and right).',
    te: 'ప్రతి node కు గరిష్టంగా రెండు child nodes (left మరియు right) మాత్రమే ఉండే hierarchical data structure.',
  },
  {
    term: 'Graph',
    en: 'A collection of vertices (nodes) connected by edges to represent relationships.',
    te: 'Vertices (nodes) మరియు వాటిని కలిపే edges తో కూడిన network లాంటి data structure.',
  },
  {
    term: 'Dynamic Programming',
    en: 'An optimization technique that stores answers to overlapping subproblems to avoid recomputation.',
    te: 'ఒకే subproblem ను మళ్ళీ మళ్ళీ లెక్కించకుండా దాని ఫలితాన్ని store చేసి వాడుకునే optimization పద్ధతి.',
  },
  {
    term: 'Hashing',
    en: 'Mapping keys to array indices or buckets for O(1) average lookup.',
    te: 'Keys ను array indices కు map చేసి సగటున O(1) సమయంలో విలువలను వెతికే పద్ధతి.',
  },
];

export function getBiText(text: BilingualText, lang: 'en' | 'te'): { value: string; isFallback: boolean } {
  if (lang === 'te') {
    if (text.te && text.te.trim().length > 0) {
      return { value: text.te, isFallback: false };
    }
    return { value: text.en, isFallback: true };
  }
  return { value: text.en, isFallback: false };
}
