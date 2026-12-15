import type {IssueResponse} from "./types/issue.ts";
import {authorizedApiFetch} from "./authorized-http.ts";

export async function getIssues(projectId: number): Promise<IssueResponse[]> {
    const response = await authorizedApiFetch("/projects/" + projectId + "/issues");
    return response.json()
}