"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  Users,
  Droplet,
  PlusCircle,
  ClipboardList,
  Wallet,
  Home,
  LogOut,
  X,
} from "lucide-react";

import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  authClient,
  setStoredAuthToken,
  syncAuthSession,
} from "@/lib/auth-client";
import useRole from "@/hooks/useRole";

interface DashboardSidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

const DashboardSidebar = ({
  isOpen,
  isCollapsed,
  onClose,
}: DashboardSidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { role, isLoading, user } = useRole();

  const commonMenus = [
    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { title: "My Profile", href: "/dashboard/profile", icon: UserRound },
  ];

  const donorMenus = [
    { title: "My Donation Requests", href: "/dashboard/my-donation-requests", icon: ClipboardList },
    { title: "Create Donation Request", href: "/dashboard/create-donation-request", icon: PlusCircle },
  ];

  const adminMenus = [
    { title: "All Users", href: "/dashboard/all-users", icon: Users },
    { title: "All Donation Requests", href: "/dashboard/all-blood-donation-request", icon: Droplet },
  ];

  const volunteerMenus = [
    { title: "All Donation Requests", href: "/dashboard/all-blood-donation-request", icon: Droplet },
  ];

  const fundingMenu = {
    title: "Funding",
    href: "/funding",
    icon: Wallet,
  };

  const roleMenus =
    role === "admin"
      ? adminMenus
      : role === "volunteer"
        ? volunteerMenus
        : role === "donor"
          ? donorMenus
          : [];

  const menus = [...commonMenus, ...roleMenus, fundingMenu];

  const handleLogout = async () => {
    try {
      const result = await authClient.signOut();
      if (result.error) {
        toast.error(result.error.message || "Logout failed. Please try again.");
        return;
      }
      setStoredAuthToken(null);
      queryClient.clear();
      await syncAuthSession();
      onClose();
      toast.success("Logged out successfully");
      router.push("/login");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Logout failed. Please try again.",
      );
    }
  };

  return (
    <>
      {isOpen && (
        <button
          onClick={onClose}
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col border-r border-white/10 bg-[#211B22] text-white transition-all duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "lg:w-20" : "lg:w-72"}`}
      >
        {/* Logo */}
        <div
          className={`flex h-20 shrink-0 items-center border-b border-white/10 ${
            isCollapsed ? "justify-center px-2 lg:px-0" : "justify-between px-6"
          }`}
        >
          <Link
            href="/"
            onClick={onClose}
            title={isCollapsed ? "RedPulse Home" : undefined}
            className="flex items-center gap-3"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8B4B8] text-[#493747]">
              <Droplet size={22} strokeWidth={2.3} />
            </span>

            <span className={`${isCollapsed ? "lg:hidden" : ""} flex flex-col`}>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Red<span className="text-[#E8B4B8]">Pulse</span>.
              </span>
              <span className="text-[8px] font-semibold uppercase tracking-[2px] text-white/50">
                Donate. Save. Repeat.
              </span>
            </span>
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-white/60 transition hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Profile */}
        <div
          className={`mx-4 mt-5 rounded-xl border border-white/10 bg-white/5 p-3 ${
            isCollapsed ? "lg:mx-2 lg:flex lg:justify-center" : "p-4"
          }`}
        >
          <div className="flex items-center gap-3">
            <img
              src={user?.image || "/avatar.png"}
              alt="User avatar"
              title={isCollapsed ? user?.name || "User" : undefined}
              className="h-11 w-11 shrink-0 rounded-full border-2 border-[#E8B4B8] object-cover"
            />

            <div className={`${isCollapsed ? "lg:hidden" : ""} min-w-0`}>
              <p className="truncate text-sm font-bold text-white">
                {isLoading ? "Loading..." : user?.name || "User"}
              </p>
              <span className="mt-1 inline-block rounded-full bg-[#E8B4B8]/15 px-2 py-0.5 text-[10px] font-bold capitalize text-[#E8B4B8]">
                {isLoading ? "..." : role || "Donor"}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div
          className={`flex-1 overflow-y-auto py-7 ${
            isCollapsed ? "px-2 lg:px-2" : "px-4"
          }`}
        >
          <p
            className={`mb-4 px-3 text-[11px] font-bold uppercase tracking-[2px] text-white/40 ${
              isCollapsed ? "lg:hidden" : ""
            }`}
          >
            Main Menu
          </p>

          <nav className="space-y-2">
            {menus.map((item) => {
              const Icon = item.icon;

              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  title={isCollapsed ? item.title : undefined}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    isCollapsed ? "lg:justify-center lg:px-0" : ""
                  } ${
                    isActive
                      ? "bg-[#E8B4B8] text-[#493747] shadow-md shadow-black/20"
                      : "text-white/65 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} strokeWidth={2} className="shrink-0" />
                  <span className={isCollapsed ? "lg:hidden" : ""}>
                    {item.title}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div
          className={`shrink-0 space-y-2 border-t border-white/10 p-4 ${
            isCollapsed ? "lg:px-2" : ""
          }`}
        >
          <Link
            href="/"
            onClick={onClose}
            title={isCollapsed ? "Back to Home" : undefined}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/10 hover:text-white ${
              isCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <Home size={19} className="shrink-0" />
            <span className={isCollapsed ? "lg:hidden" : ""}>
              Back to Home
            </span>
          </Link>

          <button
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#E8B4B8] transition hover:bg-[#E8B4B8]/10 ${
              isCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <LogOut size={19} className="shrink-0" />
            <span className={isCollapsed ? "lg:hidden" : ""}>
              Logout
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
