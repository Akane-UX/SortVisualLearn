export type AlgorithmId =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'shell'
  | 'merge'
  | 'quick'
  | 'heap'
  | 'tim'
  | 'counting'
  | 'radix';

export type PresetType = 'random' | 'nearly-sorted' | 'reversed' | 'few-unique';

export type AppMode = 'learn' | 'race' | 'quiz';

export type TopicDomain = 'sort' | 'search';

export type CodeLanguage = 'pseudo' | 'python' | 'javascript' | 'dart' | 'java' | 'cpp';

export interface ArrayElement {
  id: string;
  value: number;
}

export interface MergeSplitState {
  left: number;
  mid: number;
  right: number;
  phase: 'divide' | 'merge' | 'merged';
}

export interface SortStep {
  array: ArrayElement[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot?: number;
  range?: [number, number];
  mergeSplit?: MergeSplitState;
  pointers: Record<string, number>;
  narration: string;
  codeLine: number;
  comparisons: number;
  swaps: number;
  isDone?: boolean;
}

export interface QuizQuestion {
  id: string;
  algorithmId: AlgorithmId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AlgorithmMeta {
  id: AlgorithmId;
  name: string;
  shortName: string;
  tagline: string;
  difficulty: 'Pemula' | 'Menengah';
  accentColor: string;
  analogyTitle: string;
  analogyDesc: string;
  howItWorks: string[];
  whenToUse: string;
  pros: string[];
  cons: string[];
  complexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  stable: boolean;
  codeSnippets: Record<CodeLanguage, string[]>;
}
