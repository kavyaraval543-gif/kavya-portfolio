export type Tone = "rust" | "navy";
export type TileSize = "large" | "small" | "narrow";

export type ProjectStat = { label: string; value: string };
export type FlowStep = { label: string; sublabel?: string };
export type CaseStudySection = { heading: string; body: string[] };

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  role?: string;
  summary: string;
  tech: string[];
  tone: Tone;
  size: TileSize;
  visual: "crm" | "olist" | "risk" | "cred" | "swiggy" | "yard";
  stats: ProjectStat[];
  flow?: FlowStep[];
  sections: CaseStudySection[];
  links?: { github?: string; live?: string; doc?: string };
};

export const projects: Project[] = [
  {
    slug: "galaxy-crm",
    index: "01",
    title: "Galaxy Home Automation CRM",
    category: "Product Engineering",
    role: "Project Lead",
    summary:
      "A full-stack project management CRM centralizing tracking, quotations, pricing, and KPI dashboards for 65+ concurrent projects.",
    tech: ["React", "Next.js", "Python", "Flask", "PostgreSQL", "Supabase", "Vercel"],
    tone: "navy",
    size: "large",
    visual: "crm",
    stats: [
      { label: "Concurrent projects supported", value: "65+" },
      { label: "Core modules shipped", value: "6" },
      { label: "Stack", value: "Next.js · Flask" },
    ],
    flow: [
      { label: "Frontend", sublabel: "Next.js / React" },
      { label: "API", sublabel: "Python / Flask" },
      { label: "Database", sublabel: "PostgreSQL / Supabase" },
      { label: "Deploy", sublabel: "Vercel" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: [
          "Sales, Operations, and the AI team at Galaxy Home Automation were each tracking the same projects in different places — spreadsheets, chat threads, and one-off documents. As concurrent project count climbed past 60, that fragmentation showed up directly as reporting delay and manual re-entry work.",
          "There was no single system of record for project status, quotations, or pricing that every function could trust at the same time.",
        ],
      },
      {
        heading: "The System",
        body: [
          "A centralized CRM built around six modules: project tracking, a quotation builder, floor-plan visualization, automated pricing, real-time KPI dashboards, and automated notifications.",
          "Every module reads and writes against the same project record, so a status change in one view is immediately reflected everywhere else — no re-entry, no stale numbers.",
        ],
      },
      {
        heading: "My Role",
        body: [
          "Project Lead — owned the module roadmap, coordinated build priorities with engineering, and made the call on what shipped first based on which manual workflow was causing the most delay.",
        ],
      },
      {
        heading: "Key Decisions",
        body: [
          "Split the system into a Next.js frontend and a Flask API so the dashboard, pricing logic, and quotation workflows could be developed and deployed independently.",
          "Used PostgreSQL via Supabase as the single source of truth for project, quotation, and pricing data, replacing per-team spreadsheets.",
          "Deployed on Vercel for fast iteration — every module shipped incrementally rather than as one large release.",
        ],
      },
      {
        heading: "Technology",
        body: [
          "Frontend: React / Next.js. Backend: Python / Flask. Data: PostgreSQL / Supabase. Deployment: Vercel.",
        ],
      },
      {
        heading: "Execution",
        body: [
          "Built and shipped module by module, prioritizing the dashboard and notification workflows first since those directly targeted reporting delay — the same delay tracked in the internship's reporting metrics.",
        ],
      },
      {
        heading: "Impact",
        body: [
          "Currently supports 65+ concurrent projects across Sales, AI, and Operations. This is the system behind the reporting-delay and manual-tracking reductions described in the Galaxy Home Automation internship.",
        ],
      },
    ],
  },
  {
    slug: "olist-sales-dashboard",
    index: "02",
    title: "Olist E-Commerce Sales Dashboard",
    category: "Data Analytics",
    summary:
      "A Power BI analysis of 99K+ orders and $16M+ revenue across a 9-table e-commerce data model, built to turn raw order data into decisions.",
    tech: ["Power BI", "SQL", "DAX"],
    tone: "navy",
    size: "large",
    visual: "olist",
    stats: [
      { label: "Orders analyzed", value: "99K+" },
      { label: "Customers analyzed", value: "96K+" },
      { label: "Revenue analyzed", value: "$16M+" },
    ],
    flow: [
      { label: "Data", sublabel: "9-table model" },
      { label: "Analysis", sublabel: "SQL + DAX" },
      { label: "Insights", sublabel: "Power BI" },
      { label: "Decisions", sublabel: "Stakeholder view" },
    ],
    sections: [
      {
        heading: "The Data",
        body: [
          "Olist's public e-commerce dataset: 99K+ orders and 96K+ customers spanning $16M+ in revenue, spread across a 9-table relational model covering orders, items, payments, reviews, customers, sellers, and products.",
        ],
      },
      {
        heading: "The Model",
        body: [
          "Modeled the 9 tables into a star schema in Power BI and wrote DAX measures for revenue, order volume, and delivery performance so every visual pulled from a single consistent calculation layer instead of one-off formulas.",
        ],
      },
      {
        heading: "The Analysis",
        body: [
          "Used SQL to shape and validate the source tables before modeling, then used DAX inside Power BI to build the metrics that mattered for the business questions — revenue by category and region, order trends over time, and delivery performance.",
        ],
      },
      {
        heading: "The Dashboard",
        body: [
          "A Power BI dashboard surfacing revenue, order volume, customer distribution, and delivery metrics in one view. Preview area below is structured for direct screenshot replacement.",
        ],
      },
      {
        heading: "What It Enables",
        body: [
          "Turns 99K+ raw order records into a decision-ready view — the kind of dashboard a sales or ops team could use to spot revenue trends and delivery bottlenecks without querying the database directly.",
        ],
      },
    ],
  },
  {
    slug: "credit-risk-portfolio",
    index: "03",
    title: "Credit Card Loan Portfolio — Risk Analysis",
    category: "Risk Analytics",
    summary:
      "Analyzed a $1.98B, 150K-loan portfolio and identified credit utilization as the top default driver — proposing underwriting changes projected to cut losses by ~$60M.",
    tech: ["SQL", "Excel"],
    tone: "rust",
    size: "large",
    visual: "risk",
    stats: [
      { label: "Portfolio analyzed", value: "$1.98B" },
      { label: "Loans analyzed", value: "150K" },
      { label: "Projected loss reduction", value: "~$60M" },
    ],
    sections: [
      {
        heading: "The Dataset",
        body: [
          "150,000 loans totaling $1.98B in portfolio value, analyzed in SQL and Excel to identify which borrower and account attributes correlated most strongly with default.",
        ],
      },
      {
        heading: "The Method",
        body: [
          "Segmented the portfolio by credit utilization, payment history, and account attributes, then compared default rates across segments to isolate the strongest predictor of default risk.",
        ],
      },
      {
        heading: "The Finding",
        body: [
          "Credit utilization stood out as the top default driver: borrowers in the high-utilization segment defaulted at 32.5%, versus 6.0% in the low-utilization segment — a gap far wider than any other variable tested.",
        ],
      },
      {
        heading: "The Recommendation",
        body: [
          "Proposed underwriting changes that weight credit utilization more heavily in approval and limit decisions, targeting the segment driving the disproportionate share of defaults.",
        ],
      },
      {
        heading: "Projected Impact",
        body: [
          "Modeled underwriting changes were projected to reduce portfolio losses by approximately $60M.",
        ],
      },
    ],
  },
  {
    slug: "cred-engagement-trust",
    index: "04",
    title: "CRED Engagement & Trust",
    category: "Product Strategy",
    summary:
      "Diagnosed a user trust deficit from 100+ reviews, prioritized fixes with RICE, and designed an A/B test to validate impact before a single line of code shipped.",
    tech: ["RICE Prioritization", "A/B Testing", "Product Research"],
    tone: "navy",
    size: "small",
    visual: "cred",
    stats: [
      { label: "User reviews analyzed", value: "100+" },
      { label: "Improvements proposed", value: "3" },
      { label: "Validation method", value: "A/B test" },
    ],
    flow: [
      { label: "User Signals", sublabel: "100+ reviews" },
      { label: "Problem", sublabel: "Trust deficit" },
      { label: "Prioritization", sublabel: "RICE" },
      { label: "Experiment", sublabel: "A/B design" },
      { label: "Impact", sublabel: "Projected" },
    ],
    sections: [
      {
        heading: "User Signals",
        body: [
          "Read and coded 100+ user reviews of CRED to pull out recurring complaints and sentiment patterns rather than relying on a single headline metric.",
        ],
      },
      {
        heading: "The Problem",
        body: [
          "The review pattern pointed to a trust deficit — users hesitating at moments in the product where confidence in the platform mattered most.",
        ],
      },
      {
        heading: "Prioritization",
        body: [
          "Used RICE (Reach, Impact, Confidence, Effort) to score and rank candidate fixes, narrowing a longer list down to three product improvements worth building first.",
        ],
      },
      {
        heading: "The Experiment",
        body: [
          "Designed an A/B test structure to validate whether the proposed changes actually moved trust and engagement before committing engineering time to a full build.",
        ],
      },
      {
        heading: "Impact",
        body: [
          "A prioritized, test-validated roadmap for closing the trust gap — full breakdown of the three proposed improvements and RICE scoring available on request.",
        ],
      },
    ],
  },
  {
    slug: "swiggy-group-ordering",
    index: "05",
    title: "Swiggy Smart Group Ordering",
    category: "Product Strategy",
    summary:
      "An end-to-end product spec for smarter group food ordering — PRD, competitive research, RICE/MoSCoW prioritization, and a 15-screen UI specification.",
    tech: ["PRD", "Competitive Research", "RICE", "MoSCoW", "UI Spec"],
    tone: "navy",
    size: "narrow",
    visual: "swiggy",
    stats: [
      { label: "Screens specified", value: "15" },
      { label: "Deliverable", value: "Full PRD" },
      { label: "Prioritization", value: "RICE + MoSCoW" },
    ],
    sections: [
      {
        heading: "The Concept",
        body: [
          "A smarter way for groups to coordinate food orders on Swiggy — reducing the back-and-forth of group ordering into a structured, single-flow experience.",
        ],
      },
      {
        heading: "Research",
        body: [
          "Competitive research across existing group-ordering patterns to identify gaps worth solving rather than starting from a blank page.",
        ],
      },
      {
        heading: "Prioritization",
        body: [
          "Used RICE and MoSCoW together to separate must-have flows from nice-to-haves, keeping the initial spec scoped to what would actually ship.",
        ],
      },
      {
        heading: "The Spec",
        body: [
          "A complete 15-screen UI specification covering the end-to-end group ordering flow. Frames below are structured placeholders — ready to swap for the real spec screens.",
        ],
      },
      {
        heading: "Deliverables",
        body: ["End-to-end PRD, competitive research summary, prioritization framework, and 15-screen UI spec."],
      },
    ],
  },
  {
    slug: "container-yard-slot-booking",
    index: "06",
    title: "Container Yard Slot Booking System",
    category: "IoT Systems",
    role: "Project Lead",
    summary:
      "An IoT-backed slot booking and QR gate-entry system for container yards, cutting truck check-in time by 35%.",
    tech: ["IoT", "Flask", "SQL", "QR Gate Entry"],
    tone: "navy",
    size: "small",
    visual: "yard",
    stats: [
      { label: "Check-in time reduction", value: "↓35%" },
      { label: "Entry validation", value: "QR-based" },
      { label: "Role", value: "Project Lead" },
    ],
    flow: [
      { label: "Truck", sublabel: "Arrival" },
      { label: "Slot Booking", sublabel: "Pre-scheduled" },
      { label: "QR Validation", sublabel: "Gate scan" },
      { label: "Gate Entry", sublabel: "Automated" },
      { label: "Yard", sublabel: "Dispatch" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: [
          "Unscheduled truck arrivals at the container yard gate created queuing and manual check-in delays at peak hours.",
        ],
      },
      {
        heading: "The System",
        body: [
          "A slot-booking system paired with QR-based gate entry: trucks book a yard slot ahead of arrival, then validate at the gate with a QR scan instead of manual paperwork checks.",
        ],
      },
      {
        heading: "My Role",
        body: [
          "Project Lead — directed the system design linking the booking flow, gate hardware, and backend validation into one pipeline.",
        ],
      },
      {
        heading: "Technology",
        body: ["IoT gate hardware, a Flask backend, and a SQL database for slot and entry records."],
      },
      {
        heading: "Impact",
        body: ["Reduced truck check-in time by 35% by replacing manual gate checks with pre-booked, QR-validated entry."],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
