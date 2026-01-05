import { CommentType, GeneralInfoType } from "@domain/interfaces/ITaskAnalyzer";
import axios from "axios";

export class TaigaIntegration {
  private api = axios.create({
    baseURL: process.env.TAIGA_API_URL || "https://api.taiga.io/api/v1",
    headers: {
      "Content-Type": "application/json",
    },
  });

  async getComments(userStoryId: string): Promise<CommentType[]> {
    const response = await this.api.get(
      `history/userstory/${userStoryId}?type=comment`
    );
    if (!Array.isArray(response.data)) return [];
    return response.data.map((comment: any) => ({
      id: comment?.id ?? "",
      user: { id: comment?.user?.pk ?? "", name: comment?.user?.name ?? "" },
      comment: comment?.comment ?? "",
      created_at: comment?.created_at ?? "",
    }));
  }

  async getGeneralInfo(projectId: string): Promise<GeneralInfoType> {
    const response = await this.api.get(
      `userstories/by_ref?order_by=kanban_order&project=${projectId}&ref=3`
    );
    const story = response.data;

    return {
      id: story.id,
      ref: story.ref,
      title: story.subject,
      description: story.description,
      status: {
        name: story.status_extra_info?.name,
        isClosed: story.status_extra_info?.is_closed ?? story.is_closed,
      },
      assignedTo: story.assigned_to_extra_info?.full_name_display || null,
      dates: {
        created: story.created_date,
        modified: story.modified_date,
        finished: story.finish_date,
      },
    };
  }
}
