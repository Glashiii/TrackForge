import type {AuthRequest, AuthResponse, RefreshTokenRequest, RegisterRequest} from "./types/auth.ts";
import {apiFetch} from "./http.ts";

export async function login(request: AuthRequest): Promise<AuthResponse> {
    const response = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify(request),
    });

    return response.json();
}

export async function refreshSession(request: RefreshTokenRequest): Promise<AuthResponse> {
    const response = await apiFetch("/auth/refresh", {
        method: "POST",
        body: JSON.stringify(request),
    })

    return response.json();
}

export async function register(request: RegisterRequest): Promise<string> {
    const response = await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify(request),
    })

    return response.text();
}
