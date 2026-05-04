import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-C4y-22Bg.js";
import { c as createLucideIcon, u as useLocation, d as defenseServices, L as Layout, B as Button, m as motion } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { C as ChevronRight } from "./chevron-right-sygbQzur.js";
import { A as ArrowRight } from "./arrow-right-VhDzJt8T.js";
import { S as Shield } from "./shield-B37P0KF7.js";
import { C as CircleCheckBig } from "./circle-check-big-DK819cRO.js";
import { U as Users } from "./users-DteST4oO.js";
import { C as Clock } from "./clock-BJr1gyJ8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
const CONSULTATION_URL = "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";
const defenseDetails = {
  "informal-invalidity": {
    whatIs: "An informal invalidity proceeding is a strategic pre-litigation tool where a prior art package is assembled and presented to challenge the validity of a patent outside of formal USPTO or court proceedings. It is used to reframe licensing negotiations, respond to demand letters, or deter infringement claims before they escalate into costly litigation.",
    whenToUse: [
      "You have received a cease-and-desist or demand letter alleging infringement",
      "You are in licensing negotiations and need leverage to contest patent validity",
      "You want to challenge a patent without triggering a formal IPR estoppel bar",
      "You seek a fast, cost-effective first response before evaluating formal proceedings",
      "Settlement or cross-licensing is the desired outcome"
    ],
    role: "PatseanIP conducts a comprehensive prior art investigation targeting the patent's key claims. Our researchers apply Boolean logic, CPC/USPC classification searches, and keyword strategies across global patent and non-patent literature databases. The result is a ranked prior art package with claim-level annotations suitable for direct use by counsel.",
    deliverables: [
      "Annotated prior art references ranked by relevance",
      "Claim-level mapping of top prior art to challenged claims",
      "Executive summary for settlement or licensing use",
      "Search strategy documentation and database log",
      "Editable claim charts in Word/PDF format"
    ],
    timeline: [
      {
        phase: "Strategy & Claim Analysis",
        duration: "1–2 days",
        description: "Review patent claims and define invalidity grounds"
      },
      {
        phase: "Prior Art Search",
        duration: "3–5 days",
        description: "Multi-database exhaustive search across global literature"
      },
      {
        phase: "Package Preparation",
        duration: "2–3 days",
        description: "Annotation, mapping, and report assembly"
      },
      {
        phase: "Delivery",
        duration: "Day 7–10",
        description: "Final package delivered in litigation-ready format"
      }
    ],
    urgencyNote: "If you have received a demand letter, time is critical. Most demand letters allow 30 days for a response. Engaging PatseanIP immediately ensures you have a strong prior art position before any deadline."
  },
  "inter-partes-review": {
    whatIs: "Inter Partes Review (IPR) is a trial proceeding conducted at the USPTO Patent Trial and Appeal Board (PTAB) to challenge the validity of an issued patent on grounds of anticipation or obviousness based on prior art patents or printed publications. IPR petitions must be filed within one year of service of a complaint for infringement and require a showing that there is a reasonable likelihood of prevailing on at least one claim.",
    whenToUse: [
      "You have been sued for patent infringement and need to mount an invalidity challenge",
      "You are a product or service company facing an NPE or patent troll asserting a broad patent",
      "You are within the one-year window from complaint service and want PTAB review",
      "You seek to cancel or narrow patent claims blocking your market entry",
      "You are pursuing a licensing defense strategy with maximum leverage"
    ],
    role: "PatseanIP provides litigation-grade invalidity research to support your IPR petition. Our team identifies the strongest prior art combinations, constructs claim charts that map each challenged claim element to prior art, and prepares analysis ready for expert declarations. We work alongside your counsel to maximize petition institution rates and trial success.",
    deliverables: [
      "Comprehensive claim charts for all challenged claims",
      "Prior art selection with anticipation and obviousness combinations",
      "Technical expert declaration support materials",
      "Institution rate-optimized petition support package",
      "Ground-by-ground prior art analysis memoranda"
    ],
    timeline: [
      {
        phase: "Claim Analysis & Strategy",
        duration: "3–5 days",
        description: "Claim construction and ground identification"
      },
      {
        phase: "Prior Art Deep Search",
        duration: "7–14 days",
        description: "Exhaustive global prior art investigation"
      },
      {
        phase: "Claim Chart Drafting",
        duration: "5–7 days",
        description: "Element-by-element prior art mapping"
      },
      {
        phase: "Expert Support Materials",
        duration: "3–5 days",
        description: "Declaration exhibits and technical summaries"
      },
      {
        phase: "Final Package Delivery",
        duration: "Day 18–31",
        description: "Complete petition-ready research package"
      }
    ],
    urgencyNote: "IPR petitions must be filed within 12 months of service of a complaint. Missing this deadline bars the IPR path entirely. Engage PatseanIP as soon as you receive notice of infringement to preserve all options."
  },
  "post-grant-review": {
    whatIs: "Post-Grant Review (PGR) is a PTAB trial proceeding available within 9 months of a patent's grant date or reissuance. Unlike IPR, PGR allows challenges on any ground of invalidity including prior art, subject matter eligibility (§ 101), written description, enablement, and indefiniteness. PGR requires a petitioner to show that it is more likely than not that at least one challenged claim is unpatentable.",
    whenToUse: [
      "A competitor's patent has just issued and threatens your current products or pipeline",
      "The patent has potential eligibility issues under Section 101 (Alice/Mayo)",
      "You need to challenge on grounds beyond prior art (written description, enablement)",
      "You are within the narrow 9-month window after the patent grant date",
      "You want the broadest possible invalidity attack on a newly issued patent"
    ],
    role: "PatseanIP provides multi-ground invalidity research spanning prior art, eligibility, and specification-based grounds. We analyze the patent's prosecution history, written description adequacy, and prior art landscape simultaneously. Our deliverables arm your counsel with the comprehensive analysis needed to draft a PGR petition with the strongest possible grounds.",
    deliverables: [
      "Prior art search and claim charts for § 102/103 grounds",
      "§ 101 subject matter eligibility analysis under Alice/Mayo framework",
      "Written description and enablement gap analysis",
      "Prosecution history summary and file wrapper review",
      "Multi-ground petition support package"
    ],
    timeline: [
      {
        phase: "Grant Date Verification & Strategy",
        duration: "1–2 days",
        description: "Confirm PGR eligibility and scope ground strategy"
      },
      {
        phase: "Multi-Ground Research",
        duration: "10–14 days",
        description: "Prior art, eligibility, and specification analysis"
      },
      {
        phase: "Analysis Integration",
        duration: "4–6 days",
        description: "Ground-by-ground synthesis and claim charting"
      },
      {
        phase: "Petition Package Delivery",
        duration: "Day 15–22",
        description: "Final research deliverables for counsel"
      }
    ],
    urgencyNote: "The 9-month PGR window is the narrowest deadline in all patent challenge proceedings. Once it closes, you lose the ability to raise § 101 and specification-based grounds at PTAB. Act immediately upon patent grant."
  },
  "ex-parte-reexamination": {
    whatIs: "Ex Parte Reexamination (Ex Parte Reexam) is a USPTO proceeding where any person — including an accused infringer — can request that the Office reconsider the patentability of an issued patent based on prior art patents or printed publications. The requester may remain anonymous and is not a party to the proceeding after filing. Reexamination is granted if the request raises a substantial new question of patentability (SNQ).",
    whenToUse: [
      "You want to challenge patent validity without becoming a formal PTAB party",
      "Anonymous filing is a strategic priority",
      "You seek to narrow overly broad claims while avoiding IPR estoppel",
      "You are running a parallel litigation defense and need a USPTO challenge option",
      "Cost constraints make formal PTAB proceedings prohibitive"
    ],
    role: "PatseanIP focuses the research on identifying prior art capable of raising a Substantial New Question of patentability — the legal threshold required for the USPTO to grant reexamination. We provide expert prior art packages with SNQ analysis that clearly demonstrates why each reference was not considered during original prosecution and how it renders claims unpatentable.",
    deliverables: [
      "Prior art references with SNQ threshold analysis",
      "Prosecution history gap identification",
      "Claim-by-claim prior art mapping",
      "Request for reexamination support materials",
      "Anonymous filing strategy memo (if required)"
    ],
    timeline: [
      {
        phase: "Prosecution History Review",
        duration: "2–3 days",
        description: "Identify what was and was not considered during examination"
      },
      {
        phase: "Prior Art Search",
        duration: "5–8 days",
        description: "Target art not before examiner raising new questions"
      },
      {
        phase: "SNQ Analysis & Report",
        duration: "3–4 days",
        description: "Formal SNQ justification with claim mapping"
      },
      {
        phase: "Package Delivery",
        duration: "Day 10–15",
        description: "Complete reexamination request support package"
      }
    ],
    urgencyNote: "While there is no strict deadline for ex parte reexamination, filing quickly after a demand or litigation commencement maximizes strategic impact and can stay district court proceedings pending reexamination outcome."
  },
  "court-proceedings": {
    whatIs: "Federal district court patent litigation is the highest-stakes forum for patent disputes. Accused infringers must mount invalidity defenses under § 102, § 103, and § 112, often alongside equitable defenses and non-infringement positions. Invalidity contentions must be served under local patent rules and are the foundation of the entire defense. The quality of prior art research at this stage directly determines litigation outcomes.",
    whenToUse: [
      "You have been served with a patent infringement complaint in federal court",
      "Invalidity contentions are due under the court's scheduling order",
      "You need expert-grade prior art for Markman (claim construction) proceedings",
      "You are preparing for summary judgment on invalidity grounds",
      "You need expert witness technical support for trial"
    ],
    role: "PatseanIP serves as the litigation research arm for patent defendants and their counsel. We conduct exhaustive invalidity investigations, prepare claim charts meeting local rule standards, support claim construction briefing with technical analysis, and prepare expert witnesses with comprehensive research materials. Our work has contributed to case dismissals, favorable claim constructions, and summary judgment victories.",
    deliverables: [
      "Local-rule-compliant invalidity contention charts",
      "Exhaustive prior art investigation report",
      "Claim construction technical analysis",
      "Expert witness preparation materials and exhibits",
      "Summary judgment support package",
      "Supplemental search reports for responsive invalidity contentions"
    ],
    timeline: [
      {
        phase: "Emergency Case Intake",
        duration: "24–48 hours",
        description: "Immediate case assessment and search strategy"
      },
      {
        phase: "Invalidity Investigation",
        duration: "14–21 days",
        description: "Full-scale prior art research across all databases"
      },
      {
        phase: "Contention Preparation",
        duration: "7–10 days",
        description: "Claim charting and contention package assembly"
      },
      {
        phase: "Ongoing Support",
        duration: "Per scheduling order",
        description: "Supplemental research, depositions, and trial prep"
      }
    ],
    urgencyNote: "Court deadlines are immovable. Invalidity contentions are typically due 45–90 days after the initial case management conference. Contact PatseanIP immediately upon service of complaint to ensure adequate research time."
  },
  "motion-to-dismiss": {
    whatIs: "A motion to dismiss under Rule 12(b)(6) based on patent ineligibility (§ 101) or other threshold invalidity grounds is among the most powerful tools for early case termination. Under the Alice/Mayo framework, patents directed to abstract ideas, laws of nature, or natural phenomena without an inventive concept are invalid. A successful motion to dismiss eliminates the case at the pleading stage — before expensive discovery begins.",
    whenToUse: [
      "The asserted patent appears directed to an abstract idea, algorithm, or business method",
      "Claims lack specific technical implementation details suggesting ineligibility",
      "You want early case termination before expensive discovery",
      "The patent claims are facially indefinite or lack written description support",
      "A 12(b)(6) motion is strategically preferred over IPR or other proceedings"
    ],
    role: "PatseanIP provides the technical underpinning for § 101 motions to dismiss. We characterize the patent claims at the correct level of abstraction for Alice Step One, identify the lack of inventive concept for Alice Step Two, and provide technical comparisons to representative cases that have been found ineligible. Our analysis enables counsel to draft the motion with precision and technical authority.",
    deliverables: [
      "Alice/Mayo framework claim analysis (Step One & Step Two)",
      "Abstract idea identification and characterization",
      "Analogous case comparison table",
      "Technical character assessment for inventive concept analysis",
      "Expert declaration support materials"
    ],
    timeline: [
      {
        phase: "Claim Eligibility Assessment",
        duration: "2–3 days",
        description: "Alice/Mayo framework analysis of all asserted claims"
      },
      {
        phase: "Case Law Mapping",
        duration: "3–4 days",
        description: "Identify analogous § 101 decisions supporting dismissal"
      },
      {
        phase: "Technical Analysis Report",
        duration: "2–3 days",
        description: "Inventive concept and abstract idea deep analysis"
      },
      {
        phase: "Brief Support Package",
        duration: "Day 7–10",
        description: "Complete motion support materials for counsel"
      }
    ],
    urgencyNote: "Motions to dismiss under Rule 12(b)(6) must be filed early in the case — typically within 21 days of service. A delayed § 101 analysis can cost you the most powerful early-exit tool available."
  }
};
function DefenseDetailPage() {
  const { pathname } = useLocation();
  const service = defenseServices.find((s) => s.slug === pathname);
  const slugKey = pathname.replace("/defense/", "");
  const details = defenseDetails[slugKey];
  const relatedServices = defenseServices.filter((s) => s.slug !== pathname);
  const jsonLd = service && details ? {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${service.title} — PatseanIP`,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "PatseanIP",
      url: "https://patseanip.com",
      foundingDate: "2019",
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "638/pn 12 Tridev Vihar Phase 4, Indira Nagar, CIMAP",
          addressLocality: "Lucknow",
          addressCountry: "IN",
          postalCode: "226015"
        },
        {
          "@type": "PostalAddress",
          streetAddress: "307 W 38th St, 16th Floor",
          addressLocality: "New York",
          addressRegion: "NY",
          addressCountry: "US",
          postalCode: "10018"
        }
      ]
    },
    serviceType: "Patent Defense Research",
    areaServed: "Worldwide",
    url: `https://patseanip.com${service.slug}`
  } : null;
  reactExports.useEffect(() => {
    if (!jsonLd) return;
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = `jsonld-defense-${slugKey}`;
    el.text = JSON.stringify(jsonLd);
    document.head.appendChild(el);
    return () => {
      var _a;
      (_a = document.getElementById(`jsonld-defense-${slugKey}`)) == null ? void 0 : _a.remove();
    };
  }, [slugKey]);
  if (!service || !details) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Service Not Found", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-96 flex flex-col items-center justify-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground", children: "Defense strategy not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { children: "Back to Home" }) })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: service.title, description: service.description, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "nav",
        {
          "aria-label": "Breadcrumb",
          className: "flex items-center gap-1.5 text-sm text-muted-foreground mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/",
                className: "hover:text-primary transition-colors",
                "data-ocid": "defense.breadcrumb.home_link",
                children: "Home"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hover:text-primary cursor-default", children: "Patent Defense" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-xs", children: service.title })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-destructive/10 text-destructive border-destructive/20 text-xs uppercase tracking-wider", children: "Patent Defense" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl lg:text-5xl font-bold text-foreground mb-5 leading-tight", children: service.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl leading-relaxed", children: service.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-start gap-3 bg-destructive/10 border border-destructive/25 rounded-xl p-4 max-w-3xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-destructive shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground leading-relaxed", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-destructive", children: [
                  "Time-sensitive:",
                  " "
                ] }),
                details.urgencyNote
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-3xl font-display font-bold text-primary", children: [
                  Number.parseInt(service.count).toLocaleString(),
                  "+"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-base text-muted-foreground", children: service.countLabel })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: CONSULTATION_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                      "data-ocid": "defense.hero.book_consultation_button",
                      children: [
                        "Book Emergency Consultation",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                      ]
                    }
                  )
                }
              )
            ] })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-6 w-6 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "What Is This Strategy?" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-base", children: details.whatIs })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5, delay: 0.1 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-6 w-6 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "When To Use This Strategy" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: details.whenToUse.map((condition, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-start gap-3",
                  "data-ocid": `defense.when_to_use.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm leading-relaxed", children: condition })
                  ]
                },
                condition
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5, delay: 0.15 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-6 w-6 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "PatseanIP's Role" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-base mb-6", children: details.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-6 border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-4", children: "What We Deliver" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: details.deliverables.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-3",
                    "data-ocid": `defense.deliverable.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-xs shrink-0 mt-0.5", children: i + 1 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: item })
                    ]
                  },
                  item
                )) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5, delay: 0.2 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-6 w-6 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Typical Engagement Timeline" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-4 top-4 bottom-4 w-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: details.timeline.map((phase, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex gap-6",
                    "data-ocid": `defense.timeline.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold text-xs", children: i + 1 }) }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold text-foreground text-sm", children: phase.phase }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: "secondary",
                              className: "text-xs font-normal bg-primary/10 text-primary border-primary/20",
                              children: phase.duration
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: phase.description })
                      ] })
                    ]
                  },
                  phase.phase
                )) })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 24 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.1 },
          className: "bg-card rounded-2xl p-6 border border-border sticky top-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-5", children: "Key Advantages" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-6", children: service.benefits.map((benefit) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: benefit })
            ] }, benefit)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/50 pt-5 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: CONSULTATION_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "block",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                      "data-ocid": "defense.sidebar.book_consultation_button",
                      children: [
                        "Book Consultation ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  className: "w-full border-border hover:border-primary hover:text-primary",
                  "data-ocid": "defense.sidebar.contact_us_button",
                  children: "Contact Us"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 pt-4 border-t border-border/50 text-xs text-muted-foreground space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-xs", children: "Direct Contact" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "🇺🇸 US: +1 (828) 798-4230" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "🇮🇳 IN: +91 6387620657" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "📧 kunal.gupta@patseanip.com" })
            ] })
          ]
        }
      ) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Other Patent Defense Strategies" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "PatseanIP supports every path to patent defense. Explore related proceedings that may complement your strategy." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: relatedServices.slice(0, 3).map((related, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.4, delay: i * 0.08 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: related.slug,
              "data-ocid": `defense.related.item.${i + 1}`,
              className: "group block bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-3", children: related.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm mb-2 group-hover:text-primary transition-colors", children: related.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed line-clamp-2", children: related.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-1 text-primary text-xs font-semibold", children: [
                  "Learn more ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                ] })
              ]
            }
          )
        },
        related.id
      )) })
    ] }) })
  ] });
}
export {
  DefenseDetailPage as default
};
