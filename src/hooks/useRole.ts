"use client";

import { useQuery } from "@tanstack/react-query";
import { authClient, getAuthHeaders } from "@/lib/auth-client";

export default function useRole() {
  const { data: session, isPending } = authClient.useSession();

  const email = session?.user?.email;

  const {
    data: dbUser,
    isLoading: isUserLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["dbUser", email],

    enabled: !!session?.user,

    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/me`,
        {
          method: "GET",
          credentials: "include",
          headers: getAuthHeaders(),
        },
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to fetch user");
      }

      return result.data;
    },
  });

  return {
    user: dbUser,
    role: dbUser?.role,
    status: dbUser?.status,
    isLoading: isPending || isUserLoading,
    isError,
    error,
    hasSession: !!session,
  };
}
