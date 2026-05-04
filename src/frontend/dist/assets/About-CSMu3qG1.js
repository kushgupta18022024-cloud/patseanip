import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-C4y-22Bg.js";
import { c as createLucideIcon, L as Layout, m as motion, e as techDomains, f as teamMembers } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { U as Users } from "./users-DteST4oO.js";
import { E as ExternalLink } from "./external-link-CLZJ718J.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M17 20v2", key: "1rnc9c" }],
  ["path", { d: "M17 2v2", key: "11trls" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M2 17h2", key: "7oei6x" }],
  ["path", { d: "M2 7h2", key: "asdhe0" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "M20 17h2", key: "1fpfkl" }],
  ["path", { d: "M20 7h2", key: "1o8tra" }],
  ["path", { d: "M7 20v2", key: "4gnj0m" }],
  ["path", { d: "M7 2v2", key: "1i4yhu" }],
  ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
  ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
];
const Cpu = createLucideIcon("cpu", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
const DOMAIN_ICONS = {
  "Automotive Engineering": "🚗",
  "Cellular Networks": "📡",
  "Clean Energy": "⚡",
  "Construction Equipment": "🏗️",
  Designs: "🎨",
  "Diabetes Management": "🩺",
  "Electrical Connectors": "🔌",
  "FinTech & Business Methods": "💳",
  "Gas Turbines": "🔥",
  "Medical Diagnostics": "🔬",
  "Packaging & Containers": "📦",
  "Petroleum Exploration": "🛢️",
  "Power Systems": "⚡",
  "Power Tools": "🔧",
  Prosthetics: "🦾",
  Robotics: "🤖",
  Semiconductors: "💻",
  "Social Media": "📱",
  "Spinal Implants": "🦴",
  "Surgical Techniques": "🏥",
  "Welding Equipment": "⚙️"
};
const databases = [
  "IEEE Xplore",
  "Google Scholar",
  "PubMed",
  "USPTO EAST",
  "Thomson Innovation",
  "Orbit Intelligence",
  "Google Patents",
  "Lens.org",
  "LexisNexis TotalPatent One",
  "Espacenet",
  "WIPO Patentscope",
  "Derwent Innovation"
];
const methodologies = [
  {
    icon: Search,
    title: "Manual Classification",
    desc: "USPC and CPC classification-based searching for comprehensive coverage"
  },
  {
    icon: Database,
    title: "Keyword Searching",
    desc: "Advanced Boolean keyword strategies tuned to invention concepts"
  },
  {
    icon: Users,
    title: "Assignee Searching",
    desc: "Targeted searches by companies and inventors in the technology space"
  },
  {
    icon: Cpu,
    title: "Boolean Logic",
    desc: "Complex multi-parameter queries combining technical and legal criteria"
  }
];
function AboutPage() {
  const [activeTab, setActiveTab] = reactExports.useState("introduction");
  const tabs = [
    { id: "introduction", label: "Introduction" },
    { id: "expertise", label: "Expertise" },
    { id: "domains", label: "Technology Domains" },
    { id: "team", label: "Team" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "About PatseanIP",
      description: "PatseanIP — founded in 2019 by Kunal Gupta. Boutique IP research firm trusted by Fortune 500 companies, litigation powerhouses, and solo inventors globally.",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "script",
          {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "PatseanIP",
                foundingDate: "2019",
                description: "Boutique IP research firm specializing in patent and trademark services",
                founder: { "@type": "Person", name: "Kunal Gupta" }
              })
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "About PatseanIP" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-hero text-foreground mb-4", children: [
                "Protecting Innovation",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Since 2019" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl leading-relaxed", children: "Boutique IP research firm trusted by prosecution-focused firms, litigation powerhouses, Fortune 500 companies, and solo practitioners worldwide." })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "nav",
          {
            className: "flex overflow-x-auto",
            role: "tablist",
            "aria-label": "About sections",
            children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === tab.id,
                onClick: () => setActiveTab(tab.id),
                "data-ocid": `about.tab.${tab.id}`,
                className: `shrink-0 px-6 py-4 font-display font-medium text-sm transition-smooth border-b-2 ${activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"}`,
                children: tab.label
              },
              tab.id
            ))
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
          activeTab === "introduction" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4 },
              className: "bg-background py-16",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-5 gap-12", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3 space-y-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-section-title text-foreground", children: [
                      "Our ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Story" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 text-muted-foreground leading-relaxed", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base", children: "PatseanIP is a research and consulting firm specializing in providing high-quality research to inventors, scientists, entrepreneurs, research scholars, law firms, and high-tech companies worldwide." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base", children: [
                        "Founded in 2019 by former patent specialist",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "Mr. Kunal Gupta" }),
                        ", PatseanIP is a boutique research firm with one of the best reputations in the industry. We are a trusted partner to prosecution-focused firms, litigation powerhouses, Fortune 500 companies, and solo practitioners across the globe."
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base", children: "PatseanIP offers expert patentability, invalidity, freedom-to-operate, and landscape searches tailored to our clients' needs and budgets. Our experience, combined with our attention to detail and commitment to accessibility, has fueled sustained growth and repeat referrals." })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", children: [
                    {
                      label: "Founded",
                      value: "2019",
                      desc: "By Mr. Kunal Gupta"
                    },
                    {
                      label: "Clients",
                      value: "500+",
                      desc: "Global law firms and corporations"
                    },
                    {
                      label: "Projects",
                      value: "38,500+",
                      desc: "Completed IP research projects"
                    },
                    {
                      label: "Countries",
                      value: "50+",
                      desc: "Patent jurisdictions covered"
                    }
                  ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "bg-card-elevated rounded-xl p-5",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-display font-bold text-accent-gold", children: stat.value }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm", children: stat.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: stat.desc })
                      ]
                    },
                    stat.label
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 border-t border-border pt-12", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-6 text-center", children: "Trusted By" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-4", children: [
                    "Fortune 500 Companies",
                    "Litigation Law Firms",
                    "IP Prosecution Firms",
                    "Solo Inventors",
                    "Research Universities",
                    "Startups & VCs"
                  ].map((partner) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-border text-muted-foreground py-2 px-4 text-sm",
                      children: partner
                    },
                    partner
                  )) })
                ] })
              ] })
            },
            "introduction"
          ),
          activeTab === "expertise" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4 },
              className: "bg-background py-16",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-section-title text-foreground mb-4", children: [
                  "Research ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Methodology" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-12 max-w-2xl", children: "Patent research is both an art and a science, requiring continuous judgment by the researcher. The PatseanIP team is rigorously trained and uses a combination of proven methodologies." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16", children: methodologies.map((method, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 24 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { delay: i * 0.1, duration: 0.5 },
                    className: "bg-card-elevated rounded-xl p-6",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(method.icon, { className: "h-6 w-6 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2 text-sm", children: method.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: method.desc })
                    ]
                  },
                  method.title
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-2xl p-8 border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-xl mb-2", children: "Databases & Tools" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "We leverage the world's most comprehensive patent and non-patent literature databases to ensure exhaustive prior art searches." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: databases.map((db) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "bg-card-elevated rounded-lg px-4 py-3 text-sm font-medium text-foreground/80 border border-border/50 flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary shrink-0" }),
                        db
                      ]
                    },
                    db
                  )) })
                ] })
              ] })
            },
            "expertise"
          ),
          activeTab === "domains" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4 },
              className: "bg-background py-16",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-section-title text-foreground mb-4", children: [
                  "Technology ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Domains" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-12 max-w-2xl", children: "Our researchers hold engineering and science degrees across 21+ technology domains, enabling domain-expert-level prior art searching." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4", children: techDomains.map((domain, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.9 },
                    whileInView: { opacity: 1, scale: 1 },
                    viewport: { once: true },
                    transition: { delay: i * 0.04, duration: 0.3 },
                    "data-ocid": `about.domain.item.${i + 1}`,
                    className: "bg-card-elevated rounded-xl p-4 flex flex-col items-center text-center gap-2 hover:border-primary/40 border border-border/50 transition-smooth cursor-default group",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl group-hover:scale-110 transition-smooth", children: DOMAIN_ICONS[domain] ?? "🔬" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground/80 leading-tight", children: domain })
                    ]
                  },
                  domain
                )) })
              ] })
            },
            "domains"
          ),
          activeTab === "team" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4 },
              className: "bg-background py-16",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-section-title text-foreground mb-4", children: [
                  "Our ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Team" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-12 max-w-2xl", children: "Premier IP professionals with deep technical degrees and decades of combined experience." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: teamMembers.map((member, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 24 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { delay: i * 0.1, duration: 0.5 },
                    className: "bg-card-elevated rounded-2xl p-8",
                    "data-ocid": `about.team.item.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-6", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-xl overflow-hidden bg-muted shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: member.image,
                          alt: member.name,
                          className: "w-full h-full object-cover",
                          onError: (e) => {
                            e.target.src = "/assets/images/placeholder.svg";
                          }
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: member.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs", children: member.role }),
                          member.linkedin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "a",
                            {
                              href: member.linkedin,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className: "flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-smooth",
                              "data-ocid": `about.team.linkedin.${i + 1}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3 w-3" }),
                                " LinkedIn"
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed mb-3", children: member.bio }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: member.expertise.slice(0, 5).map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: "border-border text-foreground/60 text-xs",
                            children: skill
                          },
                          skill
                        )) })
                      ] })
                    ] })
                  },
                  member.id
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/team",
                    className: "text-primary hover:text-primary/80 text-sm font-medium transition-smooth underline-offset-2 hover:underline",
                    "data-ocid": "about.view_team.link",
                    children: "View Full Team Profiles →"
                  }
                ) })
              ] })
            },
            "team"
          )
        ] })
      ]
    }
  );
}
export {
  AboutPage as default
};
