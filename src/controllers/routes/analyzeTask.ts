import dotenv from "dotenv";
import { AnalyzeTaskUseCase } from "@application/errors/usecases/analizeTaskUseCase";
import { ITaskAnalyzer } from "@domain/interfaces/ITaskAnalyzer";
import { AnalyzeTaskController } from "@controllers/analyseTaskController";
import { GeminiTaskAnalyzer } from "@infrastructure/google/geminiService";
import { TaigaIntegration } from "@infrastructure/integration/taigaIntegration";
import { Router } from "express";
import logger from "shared/logger";

dotenv.config();

const analyzeTask = Router();

const taigaIntegration = new TaigaIntegration();

const provider = process.env.AI_PROVIDER || "gemini";
let taskAnalyzer: ITaskAnalyzer;
switch (provider) {
  case "gemini":
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Gemini API key is not set");
    }
    taskAnalyzer = new GeminiTaskAnalyzer(process.env.GEMINI_API_KEY);
    logger.info("AI provider: Gemini");
    break;
  default:
    throw new Error("Invalid AI provider");
}

const analyzeTaskUseCase = new AnalyzeTaskUseCase(
  taigaIntegration,
  taskAnalyzer
);
const analyzeTaskController = new AnalyzeTaskController(analyzeTaskUseCase);

analyzeTask.post("/analyze", analyzeTaskController.handle);

export default analyzeTask;
