import { InternalError } from "@application/errors/appError";
import {
  ITaskAnalyzer,
  ITaskAnalysisInput,
  ITaskAnalysisResult,
} from "@domain/interfaces/ITaskAnalyzer";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { jsonrepair } from "jsonrepair";
import logger from "shared/logger";

export class GeminiTaskAnalyzer implements ITaskAnalyzer {
  private model;

  constructor(apiKey: string) {
    const genAI = new GoogleGenerativeAI(apiKey);
    this.model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
    });
  }

  async analyzeTask(input: ITaskAnalysisInput): Promise<ITaskAnalysisResult> {
    const commentsText = input.commentsAndUpdates
      .map(
        (comment) =>
          `[${comment.created_at}] ${comment.user.name}: ${comment.comment}`
      )
      .join("\n");

    const prompt = `
You are a project progress analyst.

TASK INFORMATION:
ID: ${input.task.id}
Reference: ${input.task.ref}
Title: ${input.task.title}
Description: ${input.task.description}

STATUS:
Name: ${input.task.status.name}
Is Closed: ${input.task.status.isClosed}

ASSIGNED TO:
${input.task.assignedTo || "Not assigned"}

DATES:
Created: ${input.task.dates.created}
Modified: ${input.task.dates.modified}
Finished: ${input.task.dates.finished || "Not finished"}

COMMENTS AND UPDATES:
${commentsText || "No comments available"}

Analyze the task and return the following fields:
1. currentProgress - Current status and progress percentage
2. workCompleted - What has been accomplished so far
3. workPending - What still needs to be done
4. openQuestions - Any blockers or questions that need resolution
5. estimatedTime - Time estimate to complete remaining work

Rules:
- Return ONLY valid JSON
- Do not include markdown, explanations, or code fences
- All fields must be present as strings
- Base analysis on task status, dates, and comment history
- Consider if task is closed when analyzing progress

Expected JSON schema:
{
  "currentProgress": string,
  "workCompleted": string,
  "workPending": string,
  "openQuestions": string,
  "estimatedTime": string
}
`;
logger.info(prompt)

    logger.info("Gemini AI analyzes start");
    const result = await this.model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    let text = result.response.text().trim();

    text = text
      .replace(/```json/i, "")
      .replace(/```/g, "")
      .trim();

    try {
      const result = JSON.parse(text);
      logger.info("Gemini AI analysis completed successfully");
      return result;
    } catch (error) {
      try {
        logger.warn("Failed to parse JSON from Gemini. Attempting to repair.");
        const repairedJson = jsonrepair(text);
        return JSON.parse(repairedJson);
      } catch (err) {
        throw new InternalError(
          "Failed to parse JSON from Gemini: " +
            (err as Error).message +
            ". Raw text: " +
            text
        );
      }
    }
  }
}
