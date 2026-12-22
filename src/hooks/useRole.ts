
"use client";

import { useQuery } from "@tanstack/react-query";
import { authClient } from "@/lib/auth-client";

export default function useRole() {
  const { data: session, isPending } = authClient.useSession();
  const email = session?.user?.email;

  const {
    data: dbUser,
    isLoading: isUserLoading,
    isError,
  } = useQuery({
    queryKey: ["dbUser", email],
    enabled: !!email,
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users/me?email=${email}`
      );

      if (!res.ok) throw new Error("Failed to fetch user");

      return res.json();
    },
  });

  return {
    user: dbUser,
    role: dbUser?.role,
    status: dbUser?.status,
    isLoading: isPending,
    isUserLoading,
    isError,
    hasSession: !!session,
  };
}
