import { WindowFrame } from "./WindowFrame";
import { TerminalMock } from "./TerminalMock";

/* ============================================================
   Per-service product mocks — one small, plausible slice of each
   system, built in code so it inherits tokens and stays crisp.
   Rendered on /services in place of stock photography.
   ============================================================ */

/** Healthcare: intake board with vitals and an audit footer. */
export function HealthcareMock() {
  const patients = [
    { name: "A. Rehman", mrn: "MRN-48211", hr: 72, spo2: 98, ok: true },
    { name: "S. Baig", mrn: "MRN-48197", hr: 88, spo2: 96, ok: true },
    { name: "N. Qureshi", mrn: "MRN-48202", hr: 104, spo2: 91, ok: false },
  ];
  return (
    <WindowFrame title="intake.meridianhealth.internal">
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-ink">Intake — Ward B</span>
          <span className="rounded-full bg-success/10 px-2.5 py-1 text-[10px] font-medium text-success">
            FHIR sync ✓ 09:41
          </span>
        </div>
        <div className="mt-3 overflow-hidden rounded-xl border border-line">
          {patients.map((p, i) => (
            <div
              key={p.mrn}
              className={`flex items-center justify-between px-4 py-3 text-xs ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    p.ok ? "bg-success" : "bg-danger"
                  }`}
                />
                <span className="font-medium text-ink">{p.name}</span>
                <span className="hidden font-mono text-[10px] text-subtle sm:inline">
                  {p.mrn}
                </span>
              </span>
              <span className="flex gap-2 font-mono text-[10px]">
                <span className="rounded bg-wash/[0.04] px-2 py-0.5 text-muted">
                  HR {p.hr}
                </span>
                <span
                  className={`rounded px-2 py-0.5 ${
                    p.ok ? "bg-wash/[0.04] text-muted" : "bg-danger/10 text-danger"
                  }`}
                >
                  SpO₂ {p.spo2}%
                </span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] text-subtle">
          audit: chart access — dr.reyes — logged 09:41:07
        </p>
      </div>
    </WindowFrame>
  );
}

/** POS: receipt beside terminal/queue status. */
export function PosMock() {
  const items = [
    ["Espresso doppio", "4.50"],
    ["Almond croissant", "3.75"],
    ["Cold brew (L)", "5.25"],
  ];
  return (
    <WindowFrame title="pos.northgate.local — till 04">
      <div className="grid gap-4 p-4 sm:grid-cols-[1.2fr_1fr] sm:p-5">
        <div className="rounded-xl border border-line bg-wash/[0.02] p-4">
          {items.map(([name, price]) => (
            <div
              key={name}
              className="flex justify-between py-1 text-xs text-muted"
            >
              <span>{name}</span>
              <span className="font-mono">{price}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-line pt-2 text-xs font-semibold text-ink">
            <span>Total</span>
            <span className="font-mono">$13.50</span>
          </div>
          <div className="mt-3 rounded-lg bg-success/10 px-3 py-2 text-center text-[10px] font-medium text-success">
            PAID · Visa ••••4242 · 0.9s
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {[
            ["Terminal", "online", true],
            ["Offline queue", "0 pending", true],
            ["Card reader", "connected", true],
            ["Day close", "reconciled", true],
          ].map(([label, value]) => (
            <div
              key={label as string}
              className="flex items-center justify-between rounded-xl border border-line px-3.5 py-2.5 text-[11px]"
            >
              <span className="text-subtle">{label}</span>
              <span className="flex items-center gap-1.5 font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </WindowFrame>
  );
}

/** Restaurant: kitchen display tickets with ageing timers. */
export function KitchenMock() {
  const tickets = [
    {
      table: "T12",
      age: "2:14",
      tone: "text-success",
      items: ["2× Rigatoni", "1× Branzino", "1× Burrata"],
    },
    {
      table: "T07",
      age: "6:40",
      tone: "text-[#eab308]",
      items: ["1× Ribeye (m/r)", "2× Fries", "1× Caesar"],
    },
    {
      table: "T03",
      age: "11:05",
      tone: "text-danger",
      items: ["1× Risotto", "1× Duck"],
    },
  ];
  return (
    <WindowFrame title="kds.sableco.local — expo">
      <div className="grid grid-cols-3 gap-3 p-4 sm:p-5">
        {tickets.map((t) => (
          <div
            key={t.table}
            className="rounded-xl border border-line bg-wash/[0.02] p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink">{t.table}</span>
              <span className={`font-mono text-[10px] font-medium ${t.tone}`}>
                {t.age}
              </span>
            </div>
            <ul className="mt-2 flex flex-col gap-1">
              {t.items.map((item) => (
                <li key={item} className="text-[10px] leading-snug text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </WindowFrame>
  );
}

/** HR: onboarding checklist + payroll strip. */
export function HrMock() {
  const steps = [
    ["Contract signed", true],
    ["Equipment ordered", true],
    ["Payroll enrolled", true],
    ["Badge access", false],
  ] as const;
  return (
    <WindowFrame title="people.kestrel.internal">
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-ink">Onboarding — M. Farooq</span>
          <span className="font-mono text-[10px] text-accent-ink">75%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-wash/[0.06]">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-accent to-violet" />
        </div>
        <div className="mt-3 overflow-hidden rounded-xl border border-line">
          {steps.map(([label, done], i) => (
            <div
              key={label}
              className={`flex items-center justify-between px-4 py-2.5 text-xs ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className={done ? "text-muted" : "text-subtle"}>
                {label}
              </span>
              {done ? (
                <span className="text-[10px] font-medium text-success">✓ done</span>
              ) : (
                <span className="rounded bg-wash/[0.05] px-2 py-0.5 text-[10px] text-subtle">
                  pending
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-accent/10 px-4 py-2.5 text-[11px]">
          <span className="text-accent-ink">Next payroll run</span>
          <span className="font-mono font-medium text-ink">
            Jul 31 · 2,014 employees
          </span>
        </div>
      </div>
    </WindowFrame>
  );
}

/** Custom software: a deploy session. */
export function DeployMock() {
  return (
    <TerminalMock
      title="corpro — deploy"
      lines={[
        { text: "corpro deploy --env production", tone: "cmd" },
        { text: "✓ 412 tests passed in 18.4s", tone: "ok" },
        { text: "✓ image built — sha 9f2c1a", tone: "ok" },
        { text: "→ canary at 5% · error rate 0.00%", tone: "info" },
        { text: "→ promoting to 100%", tone: "info" },
        { text: "✓ rollout complete in 2m 04s", tone: "ok" },
        { text: "handover: runbook updated · on-call unchanged", tone: "dim" },
      ]}
    />
  );
}

/** slug → mock, consumed by the services page. */
export const SERVICE_MOCKS: Record<string, React.ComponentType> = {
  healthcare: HealthcareMock,
  pos: PosMock,
  restaurant: KitchenMock,
  hr: HrMock,
  custom: DeployMock,
};
