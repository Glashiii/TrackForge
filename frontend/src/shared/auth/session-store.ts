import type {AuthResponse} from "../api/types/auth.ts";
import {create} from "zustand/react";
import {clearTokens, readTokens, saveTokens} from "./token-storage.ts";
import {refreshSession} from "../api/auth-api.ts";
import {ApiError} from "../api/http.ts";
import {queryClient} from "../api/query-client.ts";

type SessionStore = {
    tokens: AuthResponse | null;
    status: SessionStatus;
    sessionVersion: number;
    setSession: (tokens: AuthResponse) => void;
    clearSession: () => void;
    restoreSession: () => Promise<void>;
    refreshAccessToken: (rejectedToken: string) => Promise<string>;

}
type SessionStatus = 'restoring' | 'authenticated' | 'anonymous';

let pendingRefresh: {tokens: AuthResponse; promise: Promise<string>} | undefined;

export const useSessionStore = create<SessionStore>()((set, get) => ({
        tokens: null,
        status: 'restoring',
        sessionVersion: 0,

        setSession: (newTokens: AuthResponse) => {
            saveTokens(newTokens);
            set((state) => ({
                tokens: newTokens,
                status: 'authenticated',
                sessionVersion: state.sessionVersion + 1,
            }));

        },
        clearSession: () => {
            clearTokens()
            queryClient.clear()
            set((state) => ({
                tokens: null,
                status: 'anonymous',
                sessionVersion: state.sessionVersion + 1,
            }));
        },
        restoreSession: async () => {
            try {
                const tokens = readTokens();

                if (!tokens) {
                    get().clearSession()
                    return;
                } else {

                    const authResponse = await refreshSession({refreshToken: tokens.refreshToken});
                    get().setSession(authResponse);

                }
            } catch {
                get().clearSession();
            }

        },
        refreshAccessToken: async (rejectedToken: string): Promise<string> => {
            const tokens = get().tokens;
            if (!tokens) {
                throw new Error("No token provided");
            }

            if (rejectedToken !== tokens.accessToken) {
                return tokens.accessToken;
            }

            if (pendingRefresh?.tokens === tokens) {
                return pendingRefresh.promise;
            }

            const promise = refreshSession({refreshToken: tokens.refreshToken})
                .then((newTokens) => {
                    if (get().tokens !== tokens) {
                        throw new Error("Session changed during refresh");
                    }

                    saveTokens(newTokens);
                    set({tokens: newTokens});
                    return newTokens.accessToken;
                })
                .catch((error: unknown) => {
                    if (error instanceof ApiError && error.status === 401 && get().tokens === tokens) {
                        get().clearSession();
                    }

                    throw error;
                })
                .finally(() => {
                    if (pendingRefresh?.promise === promise) {
                        pendingRefresh = undefined;
                    }
                });

            pendingRefresh = {tokens, promise};
            return promise;
        }

    }
));
