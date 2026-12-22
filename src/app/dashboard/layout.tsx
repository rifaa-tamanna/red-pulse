"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useRole from "@/hooks/useRole";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { isLoading, hasSession } = useRole();

  useEffect(() => {
    if (!isLoading && !hasSession) {
      router.replace("/login");
    }
  }, [isLoading, hasSession, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!hasSession) return null;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <DashboardSidebar />
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="bg-white">
            <DashboardSidebar onNavigate={() => setOpen(false)} />
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile top bar (shudhu hamburger button) */}
        <div className="flex items-center border-b bg-white p-3 lg:hidden">
          <button onClick={() => setOpen(true)} className="text-2xl">
            ☰
          </button>
          <span className="ml-3 font-semibold">Dashboard</span>
        </div>

        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
