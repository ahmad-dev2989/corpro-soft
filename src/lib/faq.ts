/**
 * FAQ content, in its own module (NOT a "use client" file) because two
 * different worlds consume it: the client FAQ accordion and the server
 * home page's FAQPage JSON-LD. Exports from a client module reach server
 * components as opaque client references — .map() on one throws — so the
 * data must live outside the client boundary.
 */
export const FAQ_ITEMS = [
  {
    q: "Who owns the code?",
    a: "You do. Every engagement transfers the full repository, infrastructure definitions, and documentation. There is no proprietary runtime and no licence that survives the contract — your team can run the system without us from day one after handover.",
  },
  {
    q: "How do you price engagements?",
    a: "Fixed-scope discovery first (1–2 weeks, priced flat), which produces the architecture document and a milestone-based build quote. Builds are billed per milestone against working software, not hours. No open-ended retainers unless you ask for one.",
  },
  {
    q: "How long until we see working software?",
    a: "A working slice — real screens on real data, deployed — typically lands in about four weeks. Weekly demos start from week one, so scope is negotiated against evidence instead of a spec document.",
  },
  {
    q: "Can you work with our existing systems?",
    a: "That's most of our work. We build adapters for the systems you already run — EHRs, ERPs, payment processors, legacy databases — and migrate incrementally, so there's no big-bang cutover risk.",
  },
  {
    q: "Will you sign an NDA before we talk details?",
    a: "Yes, and we're used to going first. Send yours or ask for ours — either way it's signed before you have to describe anything sensitive.",
  },
  {
    q: "What happens after launch?",
    a: "Launch is the midpoint, not the end. We run the system alongside your team, instrument it, and hand over runbooks. Ongoing support is optional and separately scoped — the handover is designed so you don't need it.",
  },
];
