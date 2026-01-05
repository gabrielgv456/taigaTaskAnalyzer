export interface ITaskAnalysisInput {
  task: GeneralInfoType;
  commentsAndUpdates: CommentType[];
}

export interface ITaskAnalysisResult {
  currentProgress: string;
  workCompleted: string;
  workPending: string;
  openQuestions: string;
  estimatedTime: string;
}

export type GeneralInfoType = {
  id: string;
  ref: string;
  title: string;
  description: string;
  status: {
    name: string;
    isClosed: string;
  };
  assignedTo: string;
  dates: {
    created: string;
    modified: string;
    finished: string;
  };
};

export type CommentType = {
  id: string;
  user: {
    id: string;
    name: string;
  };
  comment: string;
  created_at: string;
};
export interface ITaskAnalyzer {
  analyzeTask(input: ITaskAnalysisInput): Promise<ITaskAnalysisResult>;
}
