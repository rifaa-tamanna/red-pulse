import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

const AUTH_TOKEN_KEY = "redpulse_auth_token";

export const getStoredAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
};

export const setStoredAuthToken = (token: string | null) => {
  if (typeof window === "undefined") return;
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
};

export const getAuthHeaders = (): HeadersInit => {
  const token = getStoredAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, ""),
  fetchOptions: {
    credentials: "include",
    auth: {
      type: "Bearer",
      token: () => getStoredAuthToken() || undefined,
    },
    onSuccess: (ctx) => {
      const token = ctx.response.headers.get("set-auth-token");
      if (token) {
        setStoredAuthToken(token);
      }
    },
  },
  plugins: [jwtClient()],
});

export const { signIn, signUp, useSession, signOut } = authClient;