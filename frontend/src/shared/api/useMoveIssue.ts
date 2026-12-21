import {useMutation} from "@tanstack/react-query";
import {queryClient} from "./query-client.ts";
import type {IssueMoveRequest} from "./types/issue.ts";
import {moveIssue} from "./issues-api.ts";

type MoveIssueVariables = {
    projectId: number;
    issueId: number;
    request: IssueMoveRequest;
};

export function useMoveIssue() {
    return useMutation({
        mutationFn: ({projectId, issueId, request}: MoveIssueVariables) => moveIssue(projectId, issueId, request),
        onSuccess: (_issue, {projectId}) =>
            queryClient.invalidateQueries({
                queryKey: ["issues", projectId],
                exact: true,
            }),
    });
}
