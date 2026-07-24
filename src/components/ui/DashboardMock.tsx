/**
 * Product mockup rendered entirely in code — a dark ops dashboard.
 *
 * Built as JSX instead of a PNG so it stays crisp at any DPI, weighs a few
 * KB, inherits the design tokens, and can be re-skinned per service page.
 * Purely decorative: aria-hidden, no interactive semantics.
 */

const SPARK = "M0 36 L14 30 L28 33 L42 22 L56 26 L70 14 L84 18 L98 8 L112 12 L126 4";

const ROWS = [
  { name: "Intake queue", value: "142", delta: "+8%", ok: true },
  { name: "Claims pending", value: "37", delta: "-12%", ok: true },
  { name: "Sync conflicts", value: "3", delta: "+2", ok: false },
  { name: "Uptime (30d)", value: "99.98%", delta: "—", ok: true },
];

export function DashboardMock() {
  return (
    <div
      aria-hidden
      // Pinned to dark tokens even in light mode — product shots stay dark.
      data-theme="dark"
      className="overflow-hidden rounded-2xl border border-line bg-[#0a0a12] text-ink shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)]"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="ml-3 hidden rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-subtle sm:block">
          ops.meridianhealth.internal
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-40 shrink-0 flex-col gap-1 border-r border-line p-3 md:flex">
          {["Overview", "Patients", "Claims", "Devices", "Audit log"].map(
            (item, i) => (
              <div
                key={item}
                className={`rounded-lg px-3 py-2 text-xs ${
                  i === 0
                    ? "bg-accent/15 font-medium text-accent-ink"
                    : "text-subtle"
                }`}
              >
                {item}
              </div>
            )
          )}
        </div>

        {/* Main panel */}
        <div className="flex-1 p-4 sm:p-5">
          {/* KPI row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Active patients", value: "12,408" },
              { label: "Avg. intake", value: "4m 12s" },
              { label: "Flags", value: "3" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-line bg-white/[0.02] p-3"
              >
                <div className="text-[10px] text-subtle">{kpi.label}</div>
                <div className="mt-1 text-sm font-semibold text-ink sm:text-lg">
                  {kpi.value}
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="mt-3 rounded-xl border border-line bg-white/[0.02] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-subtle">
                Throughput — last 14 days
              </span>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
                +18.2%
              </span>
            </div>
            <svg viewBox="0 0 126 40" className="mt-3 h-16 w-full sm:h-20">
              <defs>
                <linearGradient id="dash-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f7bff" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#4f7bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${SPARK} L126 40 L0 40 Z`} fill="url(#dash-fill)" />
              <path
                d={SPARK}
                fill="none"
                stroke="#7c9bff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="126" cy="4" r="2.5" fill="#a8c0ff" />
            </svg>
          </div>

          {/* Table */}
          <div className="mt-3 overflow-hidden rounded-xl border border-line">
            {ROWS.map((row, i) => (
              <div
                key={row.name}
                className={`flex items-center justify-between px-4 py-2.5 text-xs ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <span className="flex items-center gap-2 text-muted">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      row.ok ? "bg-success" : "bg-danger"
                    }`}
                  />
                  {row.name}
                </span>
                <span className="flex items-center gap-3">
                  <span className="font-mono text-ink">{row.value}</span>
                  <span
                    className={`hidden w-10 text-right font-mono text-[10px] sm:block ${
                      row.ok ? "text-success" : "text-danger"
                    }`}
                  >
                    {row.delta}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
