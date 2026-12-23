"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Download,
  Droplet,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Search,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { useIsDark } from "@/hooks/useIsDark";
import { BLOOD_GROUPS } from "@/lib/auth-validation";
import { districts, getUpazilas } from "@/lib/bd-locations";
import { exportDonorsToPdf, type DonorPdfItem } from "@/lib/pdf-export";

interface DonorResult extends DonorPdfItem {
  image?: string;
  role?: string;
}

function SearchDonorsInner() {
  const searchParams = useSearchParams();
  const isDark = useIsDark();

  const [bloodGroup, setBloodGroup] = useState(
    searchParams.get("bloodGroup") || "",
  );
  const [district, setDistrict] = useState(
    searchParams.get("district") || "",
  );
  const [upazila, setUpazila] = useState("");
  const [donors, setDonors] = useState<DonorResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSearching(true);
    setHasSearched(true);

    try {
      const params = new URLSearchParams();
      if (bloodGroup) params.set("bloodGroup", bloodGroup);
      if (district) params.set("district", district);
      if (upazila) params.set("upazila", upazila);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/search?${params.toString()}`,
      );
      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to search donors");
      }

      setDonors(result.data || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setIsSearching(false);
    }
  };

  const handleDownloadPdf = () => {
    if (donors.length === 0) return;
    exportDonorsToPdf(donors, { bloodGroup, district, upazila });
    toast.success("Donor search results downloaded as PDF!");
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
    isDark
      ? "border-white/10 bg-[#211B22] text-white focus:border-[#E8B4B8] focus:ring-[#E8B4B8]/20"
      : "border-[#991B1B]/15 bg-white text-[#302832] focus:border-[#991B1B] focus:ring-[#991B1B]/10"
  }`;

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  return (
    <main className="mx-auto min-h-[75vh] max-w-7xl px-5 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className={`text-sm font-bold uppercase tracking-[3px] ${accentClass}`}>
          Donor Directory
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Search Blood Donors
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Select blood group, district, and upazila to find available donors
          near you.
        </p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="mx-auto mt-8 grid max-w-4xl gap-4 rounded-2xl border border-border bg-card p-6 shadow-md sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Blood Group
          </label>
          <select
            className={inputClass}
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
            <option value="">Select Blood Group</option>
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            District
          </label>
          <select
            className={inputClass}
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setUpazila("");
            }}
          >
            <option value="">Select District</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Upazila
          </label>
          <select
            className={inputClass}
            value={upazila}
            disabled={!district}
            onChange={(e) => setUpazila(e.target.value)}
          >
            <option value="">Select Upazila</option>
            {getUpazilas(district).map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isSearching}
          className="flex h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-5 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
        >
          {isSearching ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Search size={17} />
          )}
          Search
        </button>
      </form>

      {/* Results: intentionally hidden by default until Search is clicked */}
      {hasSearched && (
        <section className="mt-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                Matching Donors ({donors.length})
              </h2>
              <p className="text-sm text-muted-foreground">
                Active donors matching your search criteria.
              </p>
            </div>

            {donors.length > 0 && (
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
              >
                <Download size={16} className={accentClass} />
                Download PDF
              </button>
            )}
          </div>

          {isSearching ? (
            <div className="flex min-h-[25vh] items-center justify-center">
              <LoaderCircle className={`animate-spin ${accentClass}`} size={32} />
            </div>
          ) : donors.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <Users className={`mx-auto mb-3 ${accentClass}`} size={36} />
              <h3 className="text-lg font-bold text-foreground">
                No Donors Found
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try broadening your district or upazila selection.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {donors.map((donor) => (
                <article
                  key={donor._id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {donor.image ? (
                        <img
                          src={donor.image}
                          alt={donor.name}
                          className="h-12 w-12 rounded-full border-2 border-[#E8B4B8] object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#493747] text-lg font-bold text-white">
                          {donor.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h3 className="font-bold text-foreground">
                          {donor.name}
                        </h3>
                        <p className="text-xs capitalize text-muted-foreground">
                          {donor.role || "Donor"}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-extrabold ${
                        isDark
                          ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                          : "bg-[#FCE8E8] text-[#991B1B]"
                      }`}
                    >
                      <Droplet size={12} />
                      {donor.bloodGroup}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin size={15} className={`shrink-0 ${accentClass}`} />
                      <span>
                        {donor.district || "—"}
                        {donor.upazila ? `, ${donor.upazila}` : ""}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail size={15} className={`shrink-0 ${accentClass}`} />
                      <span className="truncate">{donor.email}</span>
                    </p>
                    {donor.phone && (
                      <p className="flex items-center gap-2">
                        <Phone size={15} className={`shrink-0 ${accentClass}`} />
                        <span>{donor.phone}</span>
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center pt-24">
          <LoaderCircle className="animate-spin text-primary" size={32} />
        </div>
      }
    >
      <SearchDonorsInner />
    </Suspense>
  );
}