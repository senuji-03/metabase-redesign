window.pagesData = {

  /* ════════════════════════════════════════
     SIGN IN
  ════════════════════════════════════════ */
  signin: {
    meta: {
      title:       "Sign In — Metabase",
      description: "Sign in to your Metabase account.",
    },
    left: {
      logoHref:  "index.html",
      headline:  "Your data is waiting for you.",
      subtext:   "Sign in and pick up right where you left off.",
      trustItems: [
        { icon: "◈", text: "Trusted by 57,000+ companies worldwide" },
        { icon: "◉", text: "SOC 2 Type II certified · GDPR compliant" },
        { icon: "⬡", text: "99.9% uptime SLA · enterprise-grade security" },
      ],
      footerNote: "Metabase Cloud · Status: All systems operational",
    },
    form: {
      headline:      "Welcome back",
      subtext:       "Don't have an account?",
      subLinkLabel:  "Start for free →",
      subLinkHref:   "index.html",
      googleBtn:     "Continue with Google",
      githubBtn:     "Continue with GitHub",
      divider:       "or continue with email",
      fields: [
        { id: "s-email",    label: "Email address", type: "email",    placeholder: "you@company.com",  autocomplete: "email"           },
        { id: "s-password", label: "Password",      type: "password", placeholder: "Your password",    autocomplete: "current-password" },
      ],
      rememberLabel: "Remember me for 30 days",
      forgotLabel:   "Forgot password?",
      forgotHref:    "#",
      submitBtn:     "Sign in",
      terms:         "By signing in you agree to our",
      termsLink:     "Terms of Service",
      privacyLink:   "Privacy Policy",
    },
  },

  /* ════════════════════════════════════════
     PRODUCT
  ════════════════════════════════════════ */
  product: {
    meta: { title: "Product — Metabase", description: "Explore every feature Metabase offers for querying, visualizing, and sharing data." },
    hero: {
      badge:    "Product",
      headline: "The analytics platform built for teams",
      subtext:  "From visual question building to complex SQL, dashboards, and embedded analytics — Metabase handles it all.",
    },
    categories: [
      {
        icon: "◈", color: "#6366f1",
        name: "Query & Explore",
        tagline: "Ask any question, in any way",
        features: [
          { icon: "⊞", name: "Visual Query Builder", desc: "Build questions without writing a line of SQL using our intuitive point-and-click editor.", tags: ["No-code", "Self-serve"] },
          { icon: "◉", name: "SQL Editor",            desc: "Full-featured SQL editor with syntax highlighting, autocomplete, and saved snippets.", tags: ["Power users", "SQL"] },
          { icon: "⊟", name: "Notebooks",             desc: "Chain queries, filters, joins, and custom steps together in a visual pipeline.", tags: ["Advanced", "Workflows"] },
          { icon: "⬡", name: "Data Explorer",         desc: "Browse your data model and get auto-generated questions from any table.", tags: ["Discovery", "Browse"] },
        ],
      },
      {
        icon: "◉", color: "#06b6d4",
        name: "Visualize",
        tagline: "Beautiful charts, zero design skills required",
        features: [
          { icon: "◈", name: "15+ Chart Types",     desc: "Bar, line, scatter, funnel, waterfall, pivot table, and more — all fully configurable.", tags: ["Charts", "Visualization"] },
          { icon: "⬡", name: "Smart Dashboards",    desc: "Combine questions into dashboards with cross-filters, drill-downs, and click actions.", tags: ["Dashboards", "Filters"] },
          { icon: "⊕", name: "Maps",                desc: "Pin maps, grid maps, and choropleth maps for geographic data.", tags: ["Geo", "Maps"] },
          { icon: "⊙", name: "Custom Formatting",   desc: "Control every visual detail — colors, axes, labels, tooltips, and conditional formatting.", tags: ["Design", "Custom"] },
        ],
      },
      {
        icon: "⬡", color: "#10b981",
        name: "Share & Collaborate",
        tagline: "Get data into the right hands",
        features: [
          { icon: "⊞", name: "Public Sharing",   desc: "Share dashboards with a public link — no Metabase account required to view.", tags: ["Sharing", "Public"] },
          { icon: "◈", name: "Subscriptions",    desc: "Schedule automated email and Slack deliveries for any dashboard on any cadence.", tags: ["Email", "Slack"] },
          { icon: "◉", name: "Alerts",           desc: "Set threshold-based alerts and get notified the moment something important changes.", tags: ["Alerts", "Automation"] },
          { icon: "⬡", name: "Embedding",        desc: "Embed interactive charts and dashboards directly into your product or website.", tags: ["Embed", "SDK"] },
        ],
      },
      {
        icon: "⊙", color: "#f59e0b",
        name: "Govern & Scale",
        tagline: "Enterprise-grade control and compliance",
        features: [
          { icon: "⊕", name: "Granular Permissions", desc: "Database, schema, table, row, and column-level access control for every team.", tags: ["Security", "Access"] },
          { icon: "⊙", name: "SSO / SAML",           desc: "Integrate with Google, Okta, Azure AD, or any SAML 2.0 identity provider.", tags: ["Auth", "SSO"] },
          { icon: "◈", name: "Audit Logs",            desc: "Full audit trail of who viewed what and when, exportable for compliance.", tags: ["Compliance", "Audit"] },
          { icon: "⬡", name: "Multi-tenant",          desc: "Isolate data and branding per customer group from a single Metabase instance.", tags: ["SaaS", "Scale"] },
        ],
      },
    ],
    integrations: {
      headline: "Connects to 50+ data sources",
      subtext:  "Native connectors with more added every release. No ETL required.",
      databases: [
        "PostgreSQL", "MySQL", "BigQuery", "Snowflake", "Redshift",
        "MongoDB", "Databricks", "Athena", "MS SQL Server", "SQLite",
        "Presto", "Druid", "SparkSQL", "Vertica", "ClickHouse",
      ],
    },
  },

  /* ════════════════════════════════════════
     PRICING
  ════════════════════════════════════════ */
  pricing: {
    meta: { title: "Pricing — Metabase", description: "Start free and scale with plans for every team size." },
    hero: {
      badge:    "Pricing",
      headline: "Plans that scale with you",
      subtext:  "Start with our free open-source edition. Upgrade when you need more.",
    },
    tiers: [
      {
        name: "Free",
        price: "$0",
        period: "forever",
        highlight: false,
        badge: null,
        description: "For individuals and small teams exploring data for the first time.",
        cta: "Download free",
        features: [
          "Up to 5 users",
          "Unlimited questions & dashboards",
          "SQL editor",
          "7 chart types",
          "CSV / Excel export",
          "Community support",
        ],
      },
      {
        name: "Starter",
        price: "$85",
        period: "/ month",
        highlight: false,
        badge: null,
        description: "For growing teams that need more collaboration and automation.",
        cta: "Start free trial",
        features: [
          "Up to 10 users",
          "Everything in Free",
          "Email & Slack subscriptions",
          "LDAP / Google SSO",
          "Alerts",
          "Priority email support",
        ],
      },
      {
        name: "Pro",
        price: "$500",
        period: "/ month",
        highlight: true,
        badge: "Most Popular",
        description: "Advanced controls and embedding for product teams and analytics orgs.",
        cta: "Start free trial",
        features: [
          "Unlimited users",
          "Everything in Starter",
          "Advanced permissions",
          "White-labeling & branding",
          "Interactive embedding",
          "Audit logs",
          "REST API access",
          "Dedicated Slack support",
        ],
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        highlight: false,
        badge: null,
        description: "Tailored for large organizations with strict compliance and scale needs.",
        cta: "Contact sales",
        features: [
          "Everything in Pro",
          "Unlimited embedding seats",
          "Multi-tenant data isolation",
          "Dedicated infrastructure",
          "Custom SLA",
          "Onboarding & training",
          "24/7 phone & Slack support",
          "Custom billing & contracts",
        ],
      },
    ],
    faq: [
      {
        q: "Is Metabase really free?",
        a: "Yes. The open-source edition is 100% free — host it yourself and use all core features forever. Cloud plans add managed hosting, advanced permissions, and premium support.",
      },
      {
        q: "What counts as a user?",
        a: "Any person with a Metabase login. End-users viewing embedded dashboards inside your product do not count toward your user limit.",
      },
      {
        q: "Can I switch plans at any time?",
        a: "Absolutely. Upgrade or downgrade anytime. If you cancel, your data is always yours to export.",
      },
      {
        q: "Do you offer nonprofit or education pricing?",
        a: "Yes. We offer discounts for qualifying nonprofits and educational institutions. Contact us to learn more.",
      },
    ],
  },

  /* ════════════════════════════════════════
     USE CASES
  ════════════════════════════════════════ */
  "use-cases": {
    meta: { title: "Use Cases — Metabase", description: "See how SaaS, e-commerce, finance, and healthcare teams use Metabase." },
    hero: {
      badge:    "Use Cases",
      headline: "Built for every industry",
      subtext:  "See how teams across verticals use Metabase to unlock their data and move faster.",
    },
    industries: [
      {
        icon: "◈", accentColor: "#6366f1",
        name: "SaaS & Technology",
        tagline: "Ship data-driven products faster",
        description: "Embed live analytics directly into your product. Give customers self-serve reporting without building a BI tool from scratch. Free your engineers from one-off dashboard requests forever.",
        metrics: [
          { value: "3×",  label: "faster time to insight" },
          { value: "40%", label: "less engineering time on reports" },
        ],
        useCases: [
          "Customer-facing usage dashboards",
          "Product funnel & activation analysis",
          "Churn signals & retention cohorts",
          "Feature adoption tracking",
        ],
        testimonial: {
          quote:   "We replaced 6 months of dashboard engineering with a 2-week Metabase integration.",
          author:  "Alex R.",
          role:    "Head of Data, Interflow",
          initial: "A",
        },
      },
      {
        icon: "⬡", accentColor: "#06b6d4",
        name: "E-Commerce",
        tagline: "Turn customer data into revenue",
        description: "Understand your buyers, optimize your funnel, and track performance across every channel in real time. From GMV dashboards to cohort LTV analysis — all in one place.",
        metrics: [
          { value: "22%", label: "revenue lift from data-driven campaigns" },
          { value: "5×",  label: "ROI on analytics spend" },
        ],
        useCases: [
          "Revenue, GMV & order analytics",
          "Cohort LTV & repeat purchase rate",
          "Marketing attribution & spend efficiency",
          "Inventory & supply chain optimization",
        ],
        testimonial: {
          quote:   "Our CMO checks Metabase before their morning coffee. Adoption across the company has been incredible.",
          author:  "Sarah T.",
          role:    "Analytics Lead, ShopNow",
          initial: "S",
        },
      },
      {
        icon: "◉", accentColor: "#10b981",
        name: "Finance & Fintech",
        tagline: "Compliance, clarity, and control",
        description: "Secure, auditable analytics for finance teams. Row-level security ensures every role sees exactly what they're permitted to — and nothing else. Built for compliance from day one.",
        metrics: [
          { value: "99.9%", label: "uptime for critical dashboards" },
          { value: "80%",   label: "reduction in ad-hoc report requests" },
        ],
        useCases: [
          "P&L and cash flow tracking",
          "Regulatory & compliance reporting",
          "Risk monitoring dashboards",
          "Executive KPI scorecards",
        ],
        testimonial: {
          quote:   "Row-level security means every team sees exactly the data they're allowed to — and nothing more.",
          author:  "David M.",
          role:    "VP Engineering, CapFlow",
          initial: "D",
        },
      },
      {
        icon: "⊕", accentColor: "#f59e0b",
        name: "Healthcare",
        tagline: "Better insights, better outcomes",
        description: "HIPAA-ready analytics for healthcare organizations. Analyze patient outcomes, operational efficiency, and resource allocation with fine-grained access control baked in.",
        metrics: [
          { value: "35%", label: "reduction in reporting time" },
          { value: "2×",  label: "faster clinical decision support" },
        ],
        useCases: [
          "Patient outcome & quality tracking",
          "Bed utilization & capacity planning",
          "Staff scheduling analytics",
          "Claims, billing & revenue cycle",
        ],
        testimonial: {
          quote:   "Metabase gave our clinical team real data access without compromising patient privacy.",
          author:  "Dr. Priya K.",
          role:    "Chief Data Officer, MedCore",
          initial: "P",
        },
      },
    ],
  },

  /* ════════════════════════════════════════
     CUSTOMERS
  ════════════════════════════════════════ */
  customers: {
    meta: { title: "Customers — Metabase", description: "57,000+ companies rely on Metabase for their analytics." },
    hero: {
      badge:    "Customers",
      headline: "Trusted by 57,000+ companies",
      subtext:  "From early-stage startups to Fortune 500s, teams worldwide rely on Metabase to understand their data.",
    },
    stats: [
      { value: "57,000+", label: "Companies worldwide"     },
      { value: "4M+",     label: "Active users"            },
      { value: "4.8 ★",  label: "Rating on G2 (2025)"    },
      { value: "98%",     label: "Customer satisfaction"   },
    ],
    logos: [
      "Airbnb", "Atlassian", "Mixpanel", "Notion", "Linear",
      "Figma", "Vercel", "Stripe", "Shopify", "Twilio",
      "GitHub", "Dropbox", "HubSpot", "Zendesk", "Plaid",
      "Brex", "Segment", "Amplitude", "LaunchDarkly", "Intercom",
    ],
    testimonials: [
      {
        quote:   "Metabase democratized data at our company. Anyone can answer their own questions without waiting on the data team.",
        author:  "Jordan P.",
        role:    "Head of Analytics",
        company: "Notion",
        initial: "J", color: "#6366f1",
      },
      {
        quote:   "We embedded Metabase into our product in under a week. Our customers love having their own live analytics dashboards.",
        author:  "Mia L.",
        role:    "CTO",
        company: "Acmeco",
        initial: "M", color: "#06b6d4",
      },
      {
        quote:   "The SQL editor is best-in-class and the auto-generated questions saved our analysts hours every single week.",
        author:  "Tom B.",
        role:    "Senior Data Engineer",
        company: "PayCo",
        initial: "T", color: "#10b981",
      },
      {
        quote:   "After 3 years with Tableau, switching to Metabase cut our licensing costs by 70% with zero loss in capability.",
        author:  "Riya S.",
        role:    "VP of Product",
        company: "Launchpad",
        initial: "R", color: "#f59e0b",
      },
      {
        quote:   "Setup took 20 minutes. Connect the database, done. The whole company was using it by end of day.",
        author:  "Chris N.",
        role:    "Engineering Manager",
        company: "Stackr",
        initial: "C", color: "#ec4899",
      },
      {
        quote:   "Row-level security and SSO integration made our compliance team very happy — that's never an easy win.",
        author:  "Ana F.",
        role:    "Chief Security Officer",
        company: "FinEdge",
        initial: "A", color: "#a855f7",
      },
    ],
  },

  /* ════════════════════════════════════════
     ABOUT
  ════════════════════════════════════════ */
  about: {
    meta: { title: "About — Metabase", description: "Learn about the company behind the world's most popular open-source BI tool." },
    hero: {
      badge:    "About Us",
      headline: "We believe everyone deserves to understand their data",
      subtext:  "Metabase was founded in 2014 with a simple mission: make business intelligence accessible to everyone, not just analysts.",
    },
    story: {
      headline: "Our story",
      paragraphs: [
        "Metabase started as an open-source project born out of frustration with existing BI tools. We believed the only reason data wasn't accessible to everyone was bad software — not a lack of capability or intelligence.",
        "In 2015 we open-sourced Metabase and watched it spread through companies faster than we imagined. Within a year, thousands of teams were running it. Today it's one of the most-deployed business intelligence tools in the world.",
        "We're still the same company: building the fastest path between a question and an answer, for everyone from the CEO to the newest intern. We're profitable, independent, and building for decades.",
      ],
    },
    values: [
      { icon: "◈", title: "Simplicity first",    desc: "Every feature earns its place. One thing that works perfectly beats ten things that are mediocre." },
      { icon: "◉", title: "Open by default",     desc: "Open source is a feature, not a strategy. We build in public because transparency makes products better." },
      { icon: "⬡", title: "Users over revenue",  desc: "We won't add a feature just to charge for it. Features exist because users genuinely need them." },
      { icon: "⊕", title: "Long-term thinking",  desc: "We're building a company for decades, not a quick exit. That shapes every product and business decision." },
      { icon: "⊙", title: "Radical honesty",     desc: "We say what we think — internally and externally — with kindness. No corporate speak allowed." },
      { icon: "◈", title: "Bias for action",     desc: "Shipping beats planning. We learn by doing, iterate fast, and don't wait for perfect." },
    ],
    teamStats: [
      { value: "2014",  label: "Year founded"    },
      { value: "180+",  label: "Team members"    },
      { value: "30+",   label: "Countries"       },
      { value: "100%",  label: "Remote-first"    },
    ],
    investors: {
      headline: "Backed by world-class investors",
      names: ["Index Ventures", "Khosla Ventures", "Scale Venture Partners", "CRV"],
    },
  },

  /* ════════════════════════════════════════
     CLOUD
  ════════════════════════════════════════ */
  cloud: {
    meta: { title: "Metabase Cloud — Managed Analytics", description: "Get all the power of Metabase without managing any infrastructure." },
    hero: {
      badge:    "Metabase Cloud",
      headline: "All the power, none of the ops",
      subtext:  "Let us run Metabase so you can focus on your data — not your infrastructure.",
    },
    benefits: [
      { icon: "⊞", color: "#6366f1", title: "Up in minutes",         desc: "No servers, no Docker, no ops. Connect your database and start building dashboards in minutes." },
      { icon: "◉", color: "#06b6d4", title: "Always up-to-date",     desc: "We upgrade you automatically. You always have the latest features and security patches — zero effort." },
      { icon: "⬡", color: "#10b981", title: "99.9% uptime SLA",      desc: "Enterprise-grade reliability backed by a formal SLA, multi-region failover, and 24/7 monitoring." },
      { icon: "⊕", color: "#f59e0b", title: "Auto-scaling",          desc: "Traffic spikes are handled automatically. You never provision capacity or worry about performance." },
      { icon: "◈", color: "#ec4899", title: "SOC 2 Type II",         desc: "Fully certified. All data encrypted at rest and in transit. Regular third-party security audits." },
      { icon: "⊙", color: "#a855f7", title: "Managed daily backups", desc: "Automatic daily backups with point-in-time recovery. Your data is always safe and restorable." },
    ],
    comparison: {
      headline: "Cloud vs. Self-hosted",
      subtext:  "Both options give you the full Metabase feature set. The difference is who manages the infrastructure.",
      rows: [
        { feature: "Time to start",        cloud: "< 5 minutes",        self: "Hours to days"          },
        { feature: "Maintenance burden",   cloud: "Zero — we handle it", self: "Your team's time"       },
        { feature: "Version upgrades",     cloud: "Automatic",          self: "Manual"                 },
        { feature: "Backups",              cloud: "Automatic daily",    self: "You configure"          },
        { feature: "Scaling",              cloud: "Auto",               self: "Manual provisioning"    },
        { feature: "Security patches",     cloud: "Instant",            self: "Your schedule"          },
        { feature: "Uptime SLA",           cloud: "99.9% guaranteed",   self: "Depends on your infra"  },
        { feature: "Support tier",         cloud: "Priority",           self: "Community forums"       },
      ],
    },
    cta: {
      headline: "Ready to get started?",
      subtext:  "14-day free trial. No credit card required.",
      btn:      "Try Cloud free",
    },
  },

  /* ════════════════════════════════════════
     BLOG
  ════════════════════════════════════════ */
  blog: {
    meta: { title: "Blog — Metabase", description: "Tips, tutorials, and data stories from the Metabase team." },
    hero: {
      badge:    "Blog",
      headline: "Insights from the Metabase team",
      subtext:  "Tips, tutorials, and data culture stories — written by the people building and using Metabase every day.",
    },
    featured: {
      tag: "Product Update", tagColor: "#6366f1",
      date: "June 10, 2025",
      readTime: "5 min read",
      author: "The Metabase Team",
      title:   "Metabase 0.51: AI question suggestions and a 3× faster dashboard engine",
      excerpt: "Our biggest release yet. We've shipped AI-powered question suggestions, a completely rewritten async dashboard rendering engine that loads 3× faster, improved embedding theming, and over 40 smaller improvements from community feedback.",
    },
    posts: [
      {
        tag: "Tutorial", tagColor: "#10b981",
        date: "June 5, 2025", readTime: "8 min read", author: "Elena M.",
        title:   "Build a SaaS metrics dashboard in under an hour",
        excerpt: "Step-by-step: connect Postgres, build MRR, churn, and activation charts, then share with your board.",
      },
      {
        tag: "Data Culture", tagColor: "#06b6d4",
        date: "May 28, 2025", readTime: "6 min read", author: "James R.",
        title:   "Why self-serve analytics fails (and how to fix it)",
        excerpt: "Most rollouts fail not because of tooling, but because of culture. Here's what successful teams do differently.",
      },
      {
        tag: "Engineering", tagColor: "#f59e0b",
        date: "May 20, 2025", readTime: "12 min read", author: "Sophie K.",
        title:   "How we rewrote the Metabase query engine for 10× performance",
        excerpt: "A deep dive into the async pipeline, worker architecture, and the tradeoffs we made along the way.",
      },
      {
        tag: "Open Source", tagColor: "#a855f7",
        date: "May 12, 2025", readTime: "10 min read", author: "Sameer D. (CEO)",
        title:   "10 years of open source: what we learned building in public",
        excerpt: "From our first GitHub star to 37,000+ today — what we've learned about community, trust, and the open source business model.",
      },
    ],
    newsletter: {
      headline:    "Get posts in your inbox",
      subtext:     "Weekly-ish. No spam. Unsubscribe anytime.",
      placeholder: "you@company.com",
      btn:         "Subscribe",
    },
  },

  /* ════════════════════════════════════════
     DOCS
  ════════════════════════════════════════ */
  docs: {
    meta: { title: "Documentation — Metabase", description: "Guides, references, and tutorials for every Metabase feature." },
    hero: {
      badge:    "Documentation",
      headline: "Everything you need to know",
      subtext:  "Comprehensive guides, API references, and tutorials to get you productive fast.",
    },
    search: { placeholder: "Search the docs… (e.g. 'row-level security', 'embedding')" },
    categories: [
      {
        icon: "⊞", title: "Getting Started",
        desc: "Install, connect, and explore your first dataset.",
        links: [
          { label: "Quick start guide",      href: "#" },
          { label: "Connecting a database",  href: "#" },
          { label: "Your first dashboard",   href: "#" },
          { label: "Inviting your team",     href: "#" },
        ],
      },
      {
        icon: "◈", title: "Questions & Queries",
        desc: "Build visual questions, write SQL, and explore your data.",
        links: [
          { label: "Visual query builder",   href: "#" },
          { label: "SQL editor",             href: "#" },
          { label: "Filters & parameters",   href: "#" },
          { label: "Custom expressions",     href: "#" },
        ],
      },
      {
        icon: "⬡", title: "Dashboards",
        desc: "Create, filter, share, and automate interactive dashboards.",
        links: [
          { label: "Building dashboards",    href: "#" },
          { label: "Dashboard filters",      href: "#" },
          { label: "Subscriptions & alerts", href: "#" },
          { label: "Embedding dashboards",   href: "#" },
        ],
      },
      {
        icon: "⊙", title: "Admin & Permissions",
        desc: "Manage users, roles, and fine-grained access control.",
        links: [
          { label: "User management",        href: "#" },
          { label: "Row-level security",     href: "#" },
          { label: "SSO & SAML setup",       href: "#" },
          { label: "Audit logs",             href: "#" },
        ],
      },
      {
        icon: "◉", title: "Embedding",
        desc: "Embed Metabase live inside your product or website.",
        links: [
          { label: "Static embedding",       href: "#" },
          { label: "Interactive embedding",  href: "#" },
          { label: "Signed JWT tokens",      href: "#" },
          { label: "Theming & branding",     href: "#" },
        ],
      },
      {
        icon: "⊕", title: "API Reference",
        desc: "Programmatically interact with every Metabase resource.",
        links: [
          { label: "REST API overview",      href: "#" },
          { label: "Authentication",         href: "#" },
          { label: "Dashboard API",          href: "#" },
          { label: "Query API",              href: "#" },
        ],
      },
    ],
    quickLinks: [
      { icon: "⊟", label: "Changelog",   href: "#" },
      { icon: "◈", label: "GitHub",      href: "#" },
      { icon: "⬡", label: "Community",   href: "#" },
      { icon: "◉", label: "Status Page", href: "#" },
    ],
  },

  /* ════════════════════════════════════════
     CONTACT
  ════════════════════════════════════════ */
  contact: {
    meta: { title: "Contact — Metabase", description: "Get in touch with the Metabase sales, support, or community team." },
    hero: {
      badge:    "Contact",
      headline: "We'd love to hear from you",
      subtext:  "Whether you need a demo, technical help, or just want to connect — we're here.",
    },
    options: [
      {
        icon: "◈", color: "#6366f1",
        title:  "Talk to Sales",
        desc:   "Want a demo, custom pricing, or have Enterprise questions? Our sales team is ready to help.",
        cta:    "Book a demo",
        detail: "Mon–Fri, 9 am – 6 pm PT",
      },
      {
        icon: "◉", color: "#06b6d4",
        title:  "Get Support",
        desc:   "Stuck on something technical? Cloud customers get priority support with fast response times.",
        cta:    "Open a ticket",
        detail: "Avg. response: 4 hours",
      },
      {
        icon: "⬡", color: "#10b981",
        title:  "Join the Community",
        desc:   "Ask questions, share dashboards, and connect with 10,000+ Metabase users on our forum.",
        cta:    "Visit forum",
        detail: "10,000+ active members",
      },
    ],
    form: {
      headline: "Send us a message",
      subtext:  "We'll get back to you within one business day.",
      fields: [
        { id: "fname",   label: "Your name",    type: "text",     placeholder: "Jane Doe",           half: true  },
        { id: "femail",  label: "Work email",   type: "email",    placeholder: "jane@company.com",   half: true  },
        { id: "fcompany",label: "Company",      type: "text",     placeholder: "Acme Inc.",          half: true  },
        { id: "fsubject",label: "Subject",      type: "text",     placeholder: "How can we help?",   half: true  },
        { id: "fmessage",label: "Message",      type: "textarea", placeholder: "Tell us more...",    half: false },
      ],
      btn:  "Send message",
      note: "We respect your privacy. No spam, ever.",
    },
  },

};
