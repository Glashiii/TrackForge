import {useSessionStore} from "../auth/session-store.ts";
import {ApiError, apiFetch} from "./http.ts";

export async function authorizedApiFetch(path: string, options: RequestInit = {}): Promise<Response> {
    const {tokens, sessionVersion, refreshAccessToken} = useSessionStore.getState();
    const accessToken = tokens?.accessToken;
    if (!accessToken) {
        throw new Error("No access token");
    }

    const headers = new Headers(options.headers);
    headers.set("Authorization", `Bearer ${accessToken}`);

    try {
        return await apiFetch(path, {...options, headers});
    } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 401) {
            throw error;
        }

        if (useSessionStore.getState().sessionVersion !== sessionVersion) {
            throw error;
        }

        const freshToken = await refreshAccessToken(accessToken);
        if (useSessionStore.getState().sessionVersion !== sessionVersion) {
            throw error;
        }

        headers.set("Authorization", `Bearer ${freshToken}`);
        return apiFetch(path, {...options, headers});
    }
}
