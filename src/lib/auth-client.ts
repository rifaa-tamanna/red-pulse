// import { createAuthClient } from "better-auth/react";
// import { jwtClient } from "better-auth/client/plugins";

// const AUTH_TOKEN_KEY = "redpulse_auth_token";

// export const getStoredAuthToken = (): string | null => {
//   if (typeof window === "undefined") return null;
//   return localStorage.getItem(AUTH_TOKEN_KEY);
// };

// export const setStoredAuthToken = (token: string | null) => {
//   if (typeof window === "undefined") return;
//   if (token) {
//     localStorage.setItem(AUTH_TOKEN_KEY, token);
//   } else {
//     localStorage.removeItem(AUTH_TOKEN_KEY);
//   }
// };

// export const getAuthHeaders = (): HeadersInit => {
//   const token = getStoredAuthToken();
//   return token ? { Authorization: `Bearer ${token}` } : {};
// };

// export const authClient = createAuthClient({
//   baseURL: process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, ""),
//   fetchOptions: {
//     credentials: "include",
//     onRequest: (context) => {
//       const token = getStoredAuthToken();
//       if (token) {
//         context.headers.set("Authorization", `Bearer ${token}`);
//       }
//     },
//     onSuccess: (context) => {
//       const token = context.response.headers.get("set-auth-token");
//       if (token) {
//         setStoredAuthToken(token);
//       }
//     },
//   },
//   plugins: [jwtClient()],
// });

// export const syncAuthSession = async () => {
//   authClient.$store.notify("$sessionSignal");
//   await authClient.getSession();
// };

// export const { signIn, signUp, useSession, signOut } = authClient;


import { createAuthClient } from "better-auth/react";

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

export const getAuthHeaders = (): HeadersInit => ({});

export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? `${window.location.origin}/api/auth`
      : `${process.env.NEXT_PUBLIC_APP_URL || ""}/api/auth`,

  fetchOptions: {
    credentials: "include",
  },
});

export const syncAuthSession = async () => {
  authClient.$store.notify("$sessionSignal");
  return await authClient.getSession();
};

export const { signIn, signUp, useSession, signOut } = authClient;
