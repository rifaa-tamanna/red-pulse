"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface DashboardStatsData {
  totalDonors: number;
  totalFunding: number;
  totalDonationRequests: number;
  bloodGroupDistribution: Array<{ bloodGroup: string; count: number }>;
  charts: {
    daily: Array<{ label: string; requests: number; completed: number }>;
    weekly: Array<{ label: string; requests: number; completed: number }>;
    monthly: Array<{ label: string; requests: number; completed: number }>;
  };
}

const COLORS = [
  "#E8B4B8",
  "#991B1B",
  "#A87579",
  "#43866B",
  "#76566E",
  "#D96A75",
  "#493747",
  "#B94D59",
];

export default function AdminCharts({ stats }: { stats: DashboardStatsData }) {
  const [range, setRange] = useState<"daily" | "weekly" | "monthly">("daily");
  const data = stats.charts[range];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Daily / Weekly / Monthly Bar Chart */}
      <div className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6 lg:col-span-8">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">Blood Donation Request Trends</h3>
            <p className="text-xs text-muted-foreground">
              Total requests vs completed donations
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-border bg-muted/50 p-1">
            {(["daily", "weekly", "monthly"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRange(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  range === tab
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: "0.75rem",
                  color: "var(--foreground)",
                }}
              />
              <Bar
                dataKey="requests"
                name="Total Requests"
                fill="var(--chart-1)"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="completed"
                name="Completed"
                fill="var(--chart-4)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Blood Group Pie Chart */}
      <div className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6 lg:col-span-4">
        <div className="mb-4">
          <h3 className="text-lg font-bold">Requests by Blood Group</h3>
          <p className="text-xs text-muted-foreground">
            Distribution across all recorded requests
          </p>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stats.bloodGroupDistribution}
                dataKey="count"
                nameKey="bloodGroup"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={78}
                paddingAngle={3}
              >
                {stats.bloodGroupDistribution.map((entry, idx) => (
                  <Cell key={entry.bloodGroup} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: "0.75rem",
                  color: "var(--foreground)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-2 grid grid-cols-4 gap-2 text-xs">
          {stats.bloodGroupDistribution.map((item, idx) => (
            <div
              key={item.bloodGroup}
              className="flex items-center gap-1 rounded-md border border-border px-2 py-1"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
              />
              <span className="font-bold">{item.bloodGroup}</span>
              <span className="ml-auto text-muted-foreground">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}