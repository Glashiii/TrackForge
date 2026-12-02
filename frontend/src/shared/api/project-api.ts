import type {ProjectCreateRequest, ProjectResponse, ProjectUpdateRequest} from "./types/project.ts";
import {authorizedApiFetch} from "./authorized-http.ts";

export async function getProjects(): Promise<ProjectResponse[]> {
    const response = await authorizedApiFetch("/projects");
    return response.json();
}

export async function createProject(request: ProjectCreateRequest): Promise<ProjectResponse> {
    const response = await authorizedApiFetch("/projects", {
        method: "POST",
        body: JSON.stringify(request),
    });

    return response.json();
}

export async function updateProject(projectId: number, request: ProjectUpdateRequest): Promise<ProjectResponse> {
    const response = await authorizedApiFetch(`/projects/${projectId}`, {
        method: "PATCH",
        body: JSON.stringify(request),
    });

    return response.json();
}

export async function getProjectById(projectId: number): Promise<ProjectResponse> {
    const response = await authorizedApiFetch(`/projects/${projectId}`);
    return response.json();
}

export async function deleteProject(projectId: number): Promise<void> {
    await authorizedApiFetch(`/projects/${projectId}`, {
        method: "DELETE",
    });
}
