import {authorizedApiFetch} from "./authorized-http.ts";
import type {UserMeResponse} from "./types/auth.ts";

export async function getMe(): Promise<UserMeResponse> {
    const response = await authorizedApiFetch("/auth/me");
    return response.json();
}
