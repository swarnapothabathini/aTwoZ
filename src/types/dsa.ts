export type Language = 'en' | 'te';
export type Theme = 'light' | 'dark';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type TrackId =
  | 'striver-a2z'
  | 'leetcode-extra'
  | 'gfg-extra'
  | 'company-interview'
  | 'advanced-challenges';
export type ProblemStatus = 'pending' | 'completed' | 'revision';
export type CodeLanguage = 'cpp' | 'java' | 'python' | 'javascript';

export interface BilingualText {
  en: string;
  te?: string;
}

export interface Topic {
  id: string;
  stepNumber: number;
  title: BilingualText;
  shortDesc: BilingualText;
  icon: string;
  estimatedHours: number;
  prerequisites: string[];
  keySubtopics: string[];
}

export type VisualType =
  | 'basics'
  | 'sorting'
  | 'array'
  | 'binary-search'
  | 'string'
  | 'linked-list'
  | 'recursion'
  | 'bit'
  | 'stack-queue'
  | 'sliding-window'
  | 'heap'
  | 'greedy'
  | 'tree'
  | 'bst'
  | 'graph'
  | 'dp'
  | 'trie'
  | 'kmp';

export interface TheoryModule {
  topicId: string;
  introduction: BilingualText;
  definition: BilingualText;
  whyNeeded: BilingualText;
  realWorldAnalogy: BilingualText;
  howItWorks: BilingualText;
  internalWorking: BilingualText;
  memoryRepresentation: BilingualText;
  terminology: Array<{ term: string; meaning: BilingualText }>;
  cppSyntax: string;
  basicImplementation: {
    title: string;
    code: string;
    explanation: BilingualText;
  };
  visualType: VisualType;
  stepByStepExamples: Array<{
    title: BilingualText;
    input: string;
    steps: BilingualText[];
    output: string;
  }>;
  subtopicDeepDives: Array<{
    title: BilingualText;
    content: BilingualText;
    code?: string;
  }>;
  applications: BilingualText[];
  advantages: BilingualText[];
  disadvantages: BilingualText[];
  timeComplexity: Array<{
    operation: string;
    best: string;
    average: string;
    worst: string;
  }>;
  spaceComplexity: BilingualText;
  commonMistakes: BilingualText[];
  interviewConcepts: BilingualText[];
  faqs: Array<{ q: BilingualText; a: BilingualText }>;
}

export interface MultiLangCode {
  cpp: string;
  java?: string;
  python?: string;
  javascript?: string;
}

export interface ApproachDetail {
  intuition: BilingualText;
  logic: BilingualText;
  algorithm: string[];
  cppCode: string;
  codeByLang?: MultiLangCode;
  timeComplexity: string;
  spaceComplexity: string;
  limitations?: BilingualText;
  correctnessProof?: BilingualText;
}

export interface ProblemVisualStep {
  line: number;
  array?: (number | string)[];
  pointers?: Record<string, number>;
  variables?: Record<string, string | number>;
  highlight?: number[];
  found?: number[];
  explanation: string;
}

export interface ProblemVisualization {
  type: 'array' | 'two-pointers' | 'sliding-window' | 'binary-search' | 'stack' | 'tree' | 'graph' | 'dp' | 'math';
  title: string;
  defaultInput: string;
  steps: ProblemVisualStep[];
}

export interface Problem {
  id: string;
  order: number;
  title: string;
  topicId: string;
  subtopic: string;
  track: TrackId;
  difficulty: Difficulty;
  source: 'TakeUForward' | 'LeetCode' | 'GeeksforGeeks' | 'Original Practice';
  sourceUrl: string;
  tags: string[];
  interviewBadge?:
    | 'Frequently asked pattern'
    | 'Company-tagged question (verified)'
    | 'Interview-level practice'
    | 'Advanced challenge';
  companies?: string[];
  prerequisites: string[];
  statement: {
    summary: BilingualText;
    understanding?: BilingualText;
    given: BilingualText;
    find: BilingualText;
    inputFormat: string;
    outputFormat: string;
    constraints: string[];
    examples: Array<{
      input: string;
      output: string;
      explanation: BilingualText;
    }>;
  };
  approaches: {
    brute: ApproachDetail;
    better?: ApproachDetail;
    betterNote?: BilingualText;
    optimal: ApproachDetail;
  };
  codeExplanation: Array<{
    line: string;
    explanation: BilingualText;
  }>;
  dryRun: {
    input: string;
    headers: string[];
    rows: string[][];
    summary: BilingualText;
  };
  visualization?: ProblemVisualization;
  complexity: {
    time: string;
    timeReason: BilingualText;
    space: string;
    spaceReason: BilingualText;
    bestCase?: string;
    averageCase?: string;
    worstCase?: string;
  };
  interviewPrep: {
    edgeCases: BilingualText[];
    commonMistakes: BilingualText[];
    observations: BilingualText[];
    relatedPatterns: string[];
    followUps: BilingualText[];
  };
  faqs?: Array<{ q: BilingualText; a: BilingualText }>;
  relatedProblemIds: string[];
}

export interface ProgressState {
  statuses: Record<string, ProblemStatus>;
  notes: Record<string, string>;
  bookmarks?: string[];
  recentTopics: string[];
  lastVisitedProblemId: string | null;
  activityDates: string[];
  visualizationHistory?: string[];
}
