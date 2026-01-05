import { AnalyzeTaskUseCase } from "@application/errors/usecases/analizeTaskUseCase";
import { Request, Response } from "express";

export class AnalyzeTaskController {
  constructor(private analyzeTaskUseCase: AnalyzeTaskUseCase) {}

  handle = async (req: Request, res: Response) => {
    const { projectId, userStoryId } = req.body;
    const response = await this.analyzeTaskUseCase.execute(projectId, userStoryId);
    res.json(response);
  };
}
