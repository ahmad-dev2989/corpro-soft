import {
  Activity,
  CreditCard,
  UtensilsCrossed,
  Users,
  Blocks,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon: LucideIcon;
}

/**
 * Single source of truth for the service catalogue — consumed by both the
 * home overview and the /services page, so copy never drifts between them.
 * Copy is placeholder-but-realistic; refine in place.
 */
export const SERVICES: Service[] = [
  {
    slug: "healthcare",
    title: "Healthcare Systems",
    tagline: "Clinical software that clears compliance",
    description:
      "EHR platforms, patient portals, and clinical workflow tools built to survive audit. We design around HIPAA and HL7/FHIR from the first commit rather than retrofitting compliance later.",
    features: [
      "HIPAA-aligned architecture & audit trails",
      "HL7 / FHIR interoperability",
      "Patient portals and scheduling",
      "Role-based clinical access control",
    ],
    icon: Activity,
  },
  {
    slug: "pos",
    title: "Point of Sale",
    tagline: "Transactions that don't stop when the network does",
    description:
      "POS systems for retail and hospitality that stay up through outages. Offline-first sync, hardware integration, and payment flows that reconcile cleanly at close.",
    features: [
      "Offline-first transaction sync",
      "Card, contactless & terminal integration",
      "Multi-location inventory",
      "Reconciliation and end-of-day reporting",
    ],
    icon: CreditCard,
  },
  {
    slug: "restaurant",
    title: "Restaurant Management",
    tagline: "Front of house to back office, one system",
    description:
      "Order management, kitchen display, table service, and delivery integration on a single platform — so your floor staff and your accountants read from the same numbers.",
    features: [
      "Kitchen display & order routing",
      "Table and reservation management",
      "Delivery platform integration",
      "Food cost and margin analytics",
    ],
    icon: UtensilsCrossed,
  },
  {
    slug: "hr",
    title: "HR Management",
    tagline: "People operations without the spreadsheet sprawl",
    description:
      "Payroll, onboarding, time tracking, and performance in one place. Configurable to your policies and jurisdictions instead of forcing your process into someone else's template.",
    features: [
      "Payroll & benefits administration",
      "Onboarding and document workflows",
      "Time, attendance & leave tracking",
      "Performance review cycles",
    ],
    icon: Users,
  },
  {
    slug: "custom",
    title: "Custom Software",
    tagline: "When nothing off the shelf fits",
    description:
      "Bespoke platforms for operations no vendor has productised. We start with your actual workflow, not a template, and hand over code your team can own.",
    features: [
      "Discovery and systems architecture",
      "Legacy migration & modernisation",
      "Third-party and internal API integration",
      "Documentation and team handover",
    ],
    icon: Blocks,
  },
];
