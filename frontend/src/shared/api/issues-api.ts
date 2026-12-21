import type {IssueMoveRequest, IssueResponse} from "./types/issue.ts";
import {authorizedApiFetch} from "./authorized-http.ts";

export async function getIssues(projectId: number): Promise<IssueResponse[]> {
    const response = await authorizedApiFetch("/projects/" + projectId + "/issues");
    return response.json()
}

export async function moveIssue(projectId: number, issueId: number, request: IssueMoveRequest): Promise<IssueResponse> {
    const response = await authorizedApiFetch(`/projects/${projectId}/issues/${issueId}/move`, {
        method: "PATCH",
        body: JSON.stringify(request),
    });

    return response.json();
}