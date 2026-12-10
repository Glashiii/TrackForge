import {useMutation} from "@tanstack/react-query";
import {updateProject} from "./project-api.ts";
import {queryClient} from "./query-client.ts";
import type {ProjectUpdateRequest} from "./types/project.ts";

type UpdateProjectVariables = {
    projectId: number;
    request: ProjectUpdateRequest;
};

export function useUpdateProject() {
    return useMutation({
        mutationFn: ({projectId, request}: UpdateProjectVariables) => updateProject(projectId, request),
        onSuccess: async (_project, {projectId}) => {
            await Promise.all([
                queryClient.invalidateQueries({queryKey: ["projects"]}),
                queryClient.invalidateQueries({queryKey: ["project", projectId], exact: true}),
            ]);
        },
    });
}
