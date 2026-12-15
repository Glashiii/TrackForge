
import type {BoardResponse} from "./types/board.ts";
import {authorizedApiFetch} from "./authorized-http.ts";

export async function getBoard(projectId: number): Promise<BoardResponse> {
    const response = await authorizedApiFetch("/projects/" + projectId + "/board");
    return response.json()
}