window.siteContent = {
  meta: {
    title: "Metabase — Business Intelligence for Everyone",
    description: "The simplest, fastest way to get business intelligence and analytics to everyone in your company.",
  },

  nav: {
    logo: "Metabase",
    links: [
      { label: "Product",   href: "product.html"    },
      { label: "Solutions", href: "use-cases.html"  },
      { label: "Cloud",     href: "cloud.html"      },
      { label: "Pricing",   href: "pricing.html"    },
      { label: "Blog",      href: "blog.html"       },
      { label: "Docs",      href: "docs.html"       },
    ],
    ctaSecondary: "Sign in",
    ctaPrimary:   "Get started free",
  },

  hero: {
    badge:          "Now with AI-powered insights",
    headlineLine1:  "Business intelligence",
    headlineAccent: "for everyone.",
    subtext:        "Metabase is the simple, open-source way for your entire company to ask questions and learn from data — no SQL required.",
    ctaPrimary:     "Start for free",
    ctaSecondary:   "See how it works",
    stats: [
      { value: "57,000+", label: "Companies"       },
      { value: "4M+",     label: "Users worldwide"  },
      { value: "100%",    label: "Open source"      },
    ],
  },

  dashboard: {
    chromeUrl:    "app.metabase.com / Sales Dashboard",
    sidebarLogo:  "M",
    sidebarNav: [
      { icon: "⊞", label: "Home",       active: true  },
      { icon: "⬡", label: "Browse",     active: false },
      { icon: "⊕", label: "Questions",  active: false },
      { icon: "⊟", label: "Dashboards", active: false },
      { icon: "⊙", label: "Settings",   active: false },
    ],
    topbarTitle: "Sales Overview",
    kpis: [
      { value: "$2.4M",  label: "Total Revenue", trend: "+12.5%", up: true  },
      { value: "8,192",  label: "Active Users",  trend: "+8.3%",  up: true  },
      { value: "64.2%",  label: "Conversion",    trend: "-2.1%",  up: false },
    ],
    barChart: {
      title: "Monthly Revenue",
      bars: [
        { label: "Jan", value: 55 },
        { label: "Feb", value: 68 },
        { label: "Mar", value: 52 },
        { label: "Apr", value: 78 },
        { label: "May", value: 74 },
        { label: "Jun", value: 91 },
        { label: "Jul", value: 84 },
      ],
    },
    donutChart: {
      title: "By Region",
      segments: [
        { label: "Americas", value: 42, color: "#6366f1" },
        { label: "Europe",   value: 28, color: "#06b6d4" },
        { label: "APAC",     value: 20, color: "#10b981" },
        { label: "Other",    value: 10, color: "#f59e0b" },
      ],
    },
    table: {
      headers: ["Product", "Sales", "Revenue", "Growth"],
      rows: [
        ["Analytics Pro", "1,204", "$48,160", "+14%"],
        ["Starter Plan",  "3,890", "$19,450", "+6%" ],
        ["Enterprise",    "312",   "$93,600", "+22%"],
      ],
    },
  },

  footer: {
    logo:      "Metabase",
    tagline:   "Simple, open-source business intelligence.",
    copyright: "© 2025 Metabase, Inc. All rights reserved.",
    links: [
      { label: "Privacy",  href: "#" },
      { label: "Terms",    href: "#" },
      { label: "Security", href: "#" },
    ],
  },
};
