"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Search,
  Sun,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Users,
  Droplet,
  Loader2,
  X,
} from "lucide-react";
import { getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";

interface DashboardHeaderProps {
  onMenuClick: () => void;
  isSidebarOpen: boolean;
}

interface UserResult {
  _id: string;
  name: string;
  email: string;
  image?: string;
}

interface DonationResult {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  status: string;
}

interface SearchResponse {
  success: boolean;
  data: {
    users?: UserResult[];
    donationRequests?: DonationResult[];
  };
}

const DashboardHeader = ({
  onMenuClick,
  isSidebarOpen,
}: DashboardHeaderProps) => {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { role } = useRole();

  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResponse["data"]>({});
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Search users and donation requests
  useEffect(() => {
    const searchText = query.trim();

    if (searchText.length < 2) {
      setResults({});
      setShowResults(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsSearching(true);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/dashboard/search?q=${encodeURIComponent(searchText)}`,
          {
            credentials: "include",
            headers: getAuthHeaders(),
          }
        );

        if (!res.ok) {
          throw new Error("Search failed");
        }

        const data: SearchResponse = await res.json();

        setResults(data.data ?? {});
        setShowResults(true);
      } catch (error) {
        console.error("Dashboard search error:", error);
        setResults({});
        setShowResults(true);
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  const handleThemeToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleUserClick = (user: UserResult) => {
    router.push(
      `/dashboard/all-users?search=${encodeURIComponent(user.email)}`
    );
    setQuery("");
    setShowResults(false);
  };

  const handleDonationClick = (request: DonationResult) => {
    router.push(
      `/dashboard/all-blood-donation-request?search=${encodeURIComponent(request.recipientName)}`
    );
    setQuery("");
    setShowResults(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="flex min-h-20 items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">

        {/* Sidebar Toggle */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          className="shrink-0 rounded-xl border border-border bg-card p-2.5 text-foreground transition-all duration-200 hover:border-[#A87579] hover:bg-[#493747] hover:text-white"
        >
          {isSidebarOpen ? (
            <PanelLeftClose size={20} />
          ) : (
            <PanelLeftOpen size={20} />
          )}
        </button>

        {/* Page Title */}
        <div className="hidden shrink-0 sm:block">
          <h1 className="text-lg font-bold text-foreground">
            Dashboard
          </h1>
          <p className="text-xs text-muted-foreground">
            Manage your RedPulse account
          </p>
        </div>

        {/* Global Search */}
        <div className="relative ml-auto w-full max-w-md">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 transition-all focus-within:border-[#A87579] focus-within:ring-2 focus-within:ring-[#A87579]/15">
            {isSearching ? (
              <Loader2
                size={18}
                className="shrink-0 animate-spin text-[#A87579]"
              />
            ) : (
              <Search
                size={18}
                className="shrink-0 text-muted-foreground"
              />
            )}

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() =>
                query.trim().length >= 2 && setShowResults(true)
              }
              placeholder="Search users, donation requests..."
              className="h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />

            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setResults({});
                  setShowResults(false);
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* Search Results */}
          {showResults && (
            <div className="absolute right-0 top-14 z-50 max-h-[420px] w-full overflow-y-auto rounded-xl border border-border bg-card p-3 shadow-2xl">

              {/* Users - Admin only */}
              {role === "admin" && results.users?.length ? (
                <div className="mb-3">
                  <p className="mb-2 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Users size={14} />
                    Users
                  </p>

                  {results.users.map((user) => (
                    <button
                      key={user._id}
                      type="button"
                      onClick={() => handleUserClick(user)}
                      className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition hover:bg-muted"
                    >
                      <img
                        src={user.image || "/default-avatar.png"}
                        alt={user.name}
                        className="h-9 w-9 rounded-full object-cover"
                      />

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}

              {/* Donation Requests */}
              {results.donationRequests?.length ? (
                <div>
                  <p className="mb-2 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Droplet size={14} />
                    Donation Requests
                  </p>

                  {results.donationRequests.map((request) => (
                    <button
                      key={request._id}
                      type="button"
                      onClick={() => handleDonationClick(request)}
                      className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition hover:bg-muted"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#493747]/10 text-[#A87579]">
                        <Droplet size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {request.recipientName}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {request.bloodGroup} · {request.recipientUpazila},{" "}
                          {request.recipientDistrict}
                        </p>
                      </div>

                      <span className="text-xs capitalize text-muted-foreground">
                        {request.status}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}

              {/* Empty State */}
              {!results.users?.length &&
                !results.donationRequests?.length && (
                  <p className="py-6 text-center text-sm text-muted-foreground">
                    No matching results found.
                  </p>
                )}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={handleThemeToggle}
          aria-label="Toggle theme"
          className="shrink-0 rounded-xl border border-border bg-card p-2.5 text-foreground transition-all duration-200 hover:border-[#A87579] hover:text-[#A87579]"
        >
          {mounted && theme === "dark" ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
