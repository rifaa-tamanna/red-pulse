"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import useRole from "@/hooks/useRole";
import { authClient } from "@/lib/auth-client";

const menus = {
  donor: [
    { label: "Home", href: "/dashboard" },
    { label: "Profile", href: "/dashboard/profile" },
    { label: "My Donation Requests", href: "/dashboard/my-donation-requests" },
    {
      label: "Create Donation Request",
      href: "/dashboard/create-donation-request",
    },
  ],
  volunteer: [
    { label: "Home", href: "/dashboard" },
    { label: "Profile", href: "/dashboard/profile" },
    {
      label: "All Blood Donation Request",
      href: "/dashboard/all-blood-donation-request",
    },
  ],
  admin: [
    { label: "Home", href: "/dashboard" },
    { label: "Profile", href: "/dashboard/profile" },
    { label: "All Users", href: "/dashboard/all-users" },
    {
      label: "All Blood Donation Request",
      href: "/dashboard/all-blood-donation-request",
    },
  ],
};

export default function DashboardSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { user, role } = useRole();

  const items = menus[(role as keyof typeof menus) || "donor"];

  return (
    <aside className="flex h-full w-64 flex-col bg-white border-r">
      <div className="p-4 border-b text-center">
        <img
          src={user?.avatar || "/avatar.png"}
          alt="avatar"
          className="mx-auto h-16 w-16 rounded-full object-cover"
        />
        <h3 className="mt-2 font-semibold">{user?.name}</h3>
        <span className="text-xs uppercase rounded bg-red-100 px-2 py-0.5 text-red-600">
          {role}
        </span>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`block rounded px-3 py-2 text-sm ${
              pathname === item.href
                ? "bg-red-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-3 border-t space-y-1">
        <Link
          href="/"
          className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
        >
          Back to Website
        </Link>
        <Link
          href="/funding"
          className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
        >
          Funding
        </Link>
        <button
          onClick={() => authClient.signOut()}
          className="w-full text-left rounded px-3 py-2 text-sm text-red-600 hover:bg-red-50"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
