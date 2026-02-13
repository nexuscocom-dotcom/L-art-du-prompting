
export interface PromptComponent {
  id: string;
  type: 'Role' | 'Context' | 'Task' | 'Format';
  content: string;
  label: string;
  color: string;
}

export interface AnalysisResult {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}
