
export enum AppStep {
  Welcome = 'WELCOME',
  Upload = 'UPLOAD',
  Topic = 'TOPIC',
  Result = 'RESULT',
}

export enum ParagraphType {
  Descriptive = 'Descriptive',
  Narrative = 'Narrative',
  CauseEffect = 'Cause & Effect',
  Argumentative = 'Argumentative',
  Expository = 'Expository',
}

export interface AnalysisResult {
  styleAnalysis: string;
  transcribedText: string;
}

export interface FeedbackItem {
  original: string;
  suggestion: string;
  explanation: string;
}

export interface SummaryAndKeywords {
    summary: string;
    keywords: string[];
}
