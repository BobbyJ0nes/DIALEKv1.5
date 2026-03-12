export interface VocabRoot {
  word: string;
  definition: string;
  etymology?: string;
}

export interface HighlightExplanation {
  title: string;
  grammarRule?: string;
  vocabRoots?: VocabRoot[];
  examples?: string[];
  tip?: string;
}

export interface Highlight {
  id: string;
  text: string;
  type: "grammar" | "vocab" | "tutor";
  startIndex: number;
  endIndex: number;
  correction?: string;
  explanation: HighlightExplanation;
}

export interface MessageAnalysis {
  messageIndex: number;
  role: "user" | "tutor";
  highlights: Highlight[];
}

export interface AnalysisResponse {
  analysis: MessageAnalysis[];
}

export interface ConversationMessage {
  role: "user" | "tutor";
  content: string;
}
