import { j as jsxRuntimeExports, L as Link } from "./index-C4y-22Bg.js";
import { c as createLucideIcon, u as useLocation, t as trademarkServices, L as Layout, B as Button, m as motion } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { C as CircleCheckBig } from "./circle-check-big-DK819cRO.js";
import { C as Clock } from "./clock-BJr1gyJ8.js";
import { A as ArrowRight } from "./arrow-right-VhDzJt8T.js";
import { S as Shield } from "./shield-B37P0KF7.js";
import { F as FileText } from "./file-text-CR_ZCvhk.js";
import { S as Star } from "./star-dGSA6A7i.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
const CONSULTATION_URL = "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";
const serviceContent = {
  search: {
    why: "Before investing in a brand, you need to know whether the mark is available. A comprehensive trademark clearance search protects you from costly disputes, oppositions, and forced rebrands. PatseanIP's search covers USPTO, EUIPO, WIPO, national trademark offices, and common-law sources to give you a complete risk picture before you file.",
    whatWeDeliver: [
      "Full USPTO TESS + TSDR database search",
      "EUIPO, WIPO, and national trademark office searches",
      "Common law sources: business directories, domain registrations, social media handles",
      "Confusingly similar phonetic and design variant analysis",
      "Risk-stratified clearance opinion with next-step recommendations"
    ],
    deliverables: [
      "Comprehensive search report (typically 30–60 pages)",
      "Risk assessment matrix by class and territory",
      "Clearance opinion memorandum",
      "Recommended filing strategy and class selection"
    ],
    timeline: "5–7 business days for standard searches; 2–3 days for expedited.",
    seoKeywords: "trademark clearance search, trademark availability check, USPTO trademark search, brand name availability"
  },
  filing: {
    why: "Trademark registration grants you exclusive rights to your brand across your jurisdiction, creating a presumption of ownership and enabling enforcement against infringers. PatseanIP manages the entire registration process — from strategic classification advice through final registration certificate — across all major global trademark offices.",
    whatWeDeliver: [
      "Nice Classification analysis for all goods and services",
      "USPTO, IP India, EUIPO, and WIPO (Madrid Protocol) filings",
      "Specimen preparation and submission guidance",
      "Prosecution management through to registration",
      "Office action response (where included)"
    ],
    deliverables: [
      "Prepared trademark application",
      "Filing confirmation and serial number",
      "Prosecution status reporting",
      "Registration certificate upon grant"
    ],
    timeline: "Filing within 5–7 business days of engagement; prosecution timeline varies by office (USPTO: 8–12 months typical).",
    seoKeywords: "trademark filing service, trademark registration attorney, USPTO trademark application, Madrid Protocol filing"
  },
  "office-action": {
    why: "Receiving an office action from the USPTO or any trademark office does not mean rejection — it means the examiner has concerns requiring a professional response. PatseanIP's expert team crafts compelling arguments and evidence packages to overcome refusals, with an industry-leading success rate in advancing applications toward registration.",
    whatWeDeliver: [
      "Full analysis of all grounds of refusal",
      "Likelihood of confusion arguments with supporting case law",
      "Evidence of acquired distinctiveness (if applicable)",
      "Consent agreements and coexistence strategies",
      "Response filing within deadline"
    ],
    deliverables: [
      "Comprehensive office action response brief",
      "Supporting evidence appendices",
      "Amended identification of goods/services (if needed)",
      "Filed response confirmation"
    ],
    timeline: "Response drafts delivered within 7–10 business days; filed before USPTO 3-month statutory deadline.",
    seoKeywords: "trademark office action response, USPTO refusal response, likelihood of confusion response, trademark prosecution"
  },
  renewal: {
    why: "Trademark registrations require periodic maintenance filings to remain in force. Missing a Section 8 Declaration, Section 15 Affidavit, or renewal deadline can result in cancellation — wiping out years of brand equity. PatseanIP tracks all your renewal deadlines and manages filings proactively, so you never risk losing your mark.",
    whatWeDeliver: [
      "Centralized deadline monitoring across all registered marks",
      "Section 8 (Declaration of Use) preparation and filing",
      "Section 15 (Incontestability) affidavit preparation",
      "Section 9 renewal application (10-year renewals)",
      "International renewal management under Madrid Protocol"
    ],
    deliverables: [
      "Renewal filing confirmation",
      "Updated registration certificate",
      "Portfolio maintenance calendar",
      "Proof of use specimen (where required)"
    ],
    timeline: "Filings initiated 6 months before deadline; completed well within USPTO’s 1-year grace window.",
    seoKeywords: "trademark renewal service, Section 8 affidavit, trademark maintenance filing, keep trademark active"
  },
  watch: {
    why: "Registration alone does not protect your brand — ongoing vigilance is essential. Third parties file infringing marks daily, and if you do not oppose them within the statutory window (30 days in the US), you may lose your right to challenge. PatseanIP’s trademark watch service monitors global trademark databases continuously and alerts you to potential conflicts before they become threats.",
    whatWeDeliver: [
      "Real-time monitoring of USPTO, EUIPO, WIPO, and 100+ national trademark databases",
      "Phonetic, visual, and conceptual similarity screening",
      "Weekly alert reports with conflict analysis",
      "Prioritized risk assessment for each flagged mark",
      "Opposition filing support when needed"
    ],
    deliverables: [
      "Monthly trademark watch report",
      "Immediate alerts for high-risk conflicts",
      "Risk-ranked threat assessment",
      "Recommended action plan per alert"
    ],
    timeline: "Monitoring begins within 48 hours of engagement; reports delivered monthly or on detection.",
    seoKeywords: "trademark watch service, trademark monitoring, brand protection monitoring, trademark conflict alert"
  },
  opposition: {
    why: "When a potentially confusing mark enters the publication phase, you have a limited window to oppose registration. Failure to act can result in that competing mark gaining legal rights that undermine your brand. PatseanIP provides end-to-end support for TTAB opposition and cancellation proceedings, from evidentiary strategy through final briefing.",
    whatWeDeliver: [
      "Opposition and cancellation petition preparation and filing",
      "TTAB inter partes proceedings management",
      "Evidence of use and priority documentation",
      "Expert declarations and witness preparation",
      "Settlement and coexistence agreement negotiation"
    ],
    deliverables: [
      "Notice of opposition or petition to cancel",
      "Discovery strategy and evidence package",
      "Trial brief with supporting exhibits",
      "TTAB correspondence management"
    ],
    timeline: "Notice of opposition filed before publication deadline; proceedings typically 18–24 months to final decision.",
    seoKeywords: "trademark opposition TTAB, trademark cancellation proceedings, oppose trademark registration, TTAB filing"
  }
};
const slugToServiceId = {
  search: "trademark-comprehensive-search",
  filing: "trademark-registration",
  "office-action": "trademark-office-action",
  renewal: "trademark-renewal",
  watch: "trademark-watch",
  opposition: "trademark-opposition"
};
function TrademarkDetailPage() {
  const { pathname } = useLocation();
  const slug = pathname.split("/").pop() ?? "";
  const serviceId = slugToServiceId[slug];
  const service = trademarkServices.find((s) => s.id === serviceId);
  const extra = serviceContent[slug];
  const relatedServices = trademarkServices.filter((s) => s.id !== serviceId).slice(0, 3);
  if (!service || !extra) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Service Not Found", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-96 flex flex-col items-center justify-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground", children: "Service not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { children: "Back to Home" }) })
    ] }) });
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.fullDescription,
    provider: {
      "@type": "Organization",
      name: "PatseanIP",
      url: "https://patseanip.com",
      telephone: "+18287984230",
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh"
      }
    },
    serviceType: "Trademark Services",
    areaServed: "Worldwide",
    keywords: extra.seoKeywords,
    url: `https://patseanip.com${pathname}`
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: `${service.title} | PatseanIP Trademark Services`,
      description: service.fullDescription,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "script",
          {
            type: "application/ld+json",
            dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "nav",
            {
              "aria-label": "Breadcrumb",
              className: "flex items-center gap-2 text-sm text-muted-foreground mb-8",
              "data-ocid": "trademark.breadcrumb",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-primary transition-colors", children: "Home" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-40", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Trademark Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-40", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: service.title })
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: service.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Trademark Service" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-hero text-foreground mb-4", children: service.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl", children: service.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-baseline gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-3xl font-display font-bold text-primary", children: [
                    Number.parseInt(service.count).toLocaleString(),
                    "+"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg text-muted-foreground", children: service.countLabel })
                ] })
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground mb-4", children: "Overview" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8", children: service.fullDescription }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-3", children: "Why It Matters" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8 text-sm", children: extra.why }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4", children: "Our Process" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-3", children: service.process.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0 mt-0.5", children: i + 1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm leading-relaxed", children: step })
                ] }, step)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: 24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6, delay: 0.15 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card-elevated rounded-2xl p-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg mb-5", children: "Key Benefits" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4 mb-8", children: service.benefits.map((benefit) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: benefit })
                ] }, benefit)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/15 mb-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-wider mb-1", children: "Timeline" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: extra.timeline })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: CONSULTATION_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "block",
                      "data-ocid": "trademark.book_consultation.button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold", children: [
                        "Book a Free Consultation",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      className: "w-full border-border hover:border-primary hover:text-primary",
                      "data-ocid": "trademark.contact_us.button",
                      children: "Contact Us"
                    }
                  ) })
                ] })
              ] })
            }
          )
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16 border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "mb-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground mb-3", children: "What PatseanIP Delivers" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl", children: "Every engagement includes thorough documentation and actionable outputs designed to protect your brand assets." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: extra.whatWeDeliver.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.08 },
              className: "bg-card rounded-xl p-5 border border-border/60 hover:border-primary/40 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-5 w-5 text-primary mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-sm leading-relaxed", children: item })
              ]
            },
            item
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground mb-6", children: "Deliverables" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-5", children: extra.deliverables.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-medium text-sm", children: [
                      "Deliverable ",
                      i + 1
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: item })
                  ] })
                ] }, item)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6, delay: 0.15 },
              className: "bg-card rounded-2xl p-8 border border-border/60",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg mb-6", children: "Why PatseanIP?" }),
                [
                  {
                    icon: Star,
                    label: "Founded 2019",
                    desc: "Trusted by Fortune 500 companies, litigation powerhouses, and solo inventors across the globe."
                  },
                  {
                    icon: Shield,
                    label: "5,000+ Trademark Matters",
                    desc: "Comprehensive trademark services from clearance through enforcement, delivered with surgical precision."
                  },
                  {
                    icon: CircleCheckBig,
                    label: "BIZZ Award Winner",
                    desc: "Recognized for outstanding quality, professionalism, and unwavering commitment to client success."
                  }
                ].map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-start gap-4 mb-5 last:mb-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: desc })
                      ] })
                    ]
                  },
                  label
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 pt-6 border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: CONSULTATION_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "trademark.hero_consultation.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold", children: [
                      "Schedule Your Free Consultation",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                    ] })
                  }
                ) })
              ]
            }
          )
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16 border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground mb-2", children: "Related Trademark Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Explore our full suite of trademark protection services." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: relatedServices.map((rel, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.1 },
              "data-ocid": `trademark.related.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: rel.slug,
                  className: "block bg-card rounded-xl p-6 border border-border/60 hover:border-primary/50 hover:shadow-lg transition-all group",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-3", children: rel.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs", children: "Trademark" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors", children: rel.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-4 line-clamp-2", children: rel.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-primary text-sm font-medium", children: [
                      "Learn more ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                    ] })
                  ]
                }
              )
            },
            rel.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors",
                "data-ocid": "trademark.back_home.link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                  " Back to Home"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", "data-ocid": "trademark.contact.link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "border-border hover:border-primary hover:text-primary",
                children: "Get in Touch"
              }
            ) })
          ] })
        ] }) })
      ]
    }
  );
}
export {
  TrademarkDetailPage as default
};
