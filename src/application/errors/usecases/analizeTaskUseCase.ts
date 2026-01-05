import {
  ITaskAnalysisResult,
  ITaskAnalyzer,
} from "@domain/interfaces/ITaskAnalyzer";
import { TaigaIntegration } from "@infrastructure/integration/taigaIntegration";

export class AnalyzeTaskUseCase {
  constructor(
    private TaigaIntegration: TaigaIntegration,
    private taskAnalyzer: ITaskAnalyzer
  ) {}
  async execute(
    projectId: string,
    userStoryId: string
  ): Promise<ITaskAnalysisResult> {
    const comments = await this.TaigaIntegration.getComments(userStoryId);
    const generalInfo = await this.TaigaIntegration.getGeneralInfo(projectId);

    const result = await this.taskAnalyzer.analyzeTask({
      commentsAndUpdates: comments,
      task: generalInfo,
    });

    return result;
  }
}
