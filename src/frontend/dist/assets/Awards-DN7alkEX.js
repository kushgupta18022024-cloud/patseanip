import { j as jsxRuntimeExports } from "./index-C4y-22Bg.js";
import { L as Layout, b as awards, m as motion, B as Button } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { U as Users } from "./users-DteST4oO.js";
import { A as Award } from "./award-NAPxbU-j.js";
import { S as Shield } from "./shield-B37P0KF7.js";
import { S as Star } from "./star-dGSA6A7i.js";
import { E as ExternalLink } from "./external-link-CLZJ718J.js";
const CONSULTATION_URL = "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";
const trustStats = [
  { icon: Users, value: "500+", label: "Global Clients" },
  { icon: Award, value: "3", label: "BIZZ Awards" },
  { icon: Shield, value: "Fortune 500", label: "Trusted By" },
  { icon: Star, value: "5★", label: "Client Rating" }
];
function AwardsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Awards & Recognition",
      description: "PatseanIP — BIZZ Award winner and globally recognized for excellence in patent and trademark research. Trusted by Fortune 500 companies and law firms worldwide.",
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
                award: awards.map(
                  (a) => `${a.title} — ${a.organization} (${a.year})`
                )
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Awards & Recognition" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-hero text-foreground mb-4", children: [
                "Award-Winning",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "IP Excellence" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl leading-relaxed", children: "Recognized globally for outstanding standards in IP research, client service, and business excellence since 2019." })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: trustStats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.1, duration: 0.4 },
            className: "bg-card-elevated rounded-xl p-6 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { className: "h-5 w-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-display font-bold text-accent-gold", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: stat.label })
            ]
          },
          stat.label
        )) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 py-16 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "BIZZ Award — WORLDCOB" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-section-title text-foreground mb-4", children: [
                  "World Confederation of",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Business Excellence" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: "The BIZZ Award, presented by the World Confederation of Businesses (WORLDCOB), recognizes companies that have achieved outstanding levels of business excellence. PatseanIP has been honored multiple times for our commitment to quality, innovation, and exceptional client service in the intellectual property research sector." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-6", children: [
                  "Recognized for outstanding IP research quality",
                  "Excellence in customer service and professionalism",
                  "Innovation in research methodologies",
                  "Sustained growth and international reach"
                ].map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2 text-sm text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5", children: "✓" }),
                      point
                    ]
                  },
                  point
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: CONSULTATION_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "awards.book_consultation.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold", children: "Work With Award Winners" })
                  }
                )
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
              className: "flex justify-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "relative bg-card-elevated rounded-3xl p-1 shadow-2xl",
                  style: {
                    background: "linear-gradient(135deg, oklch(var(--primary)) 0%, oklch(var(--accent)) 100%)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-[calc(1.5rem-4px)] p-10 text-center min-w-[280px]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-12 w-12 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2", children: "World Confederation of Businesses" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-black text-3xl text-accent-gold mb-1", children: "BIZZ" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-xl text-foreground mb-4", children: "Award of Excellence" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-lg text-primary mb-2", children: "PatseanIP" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground mb-4", children: "Patent & Trademark Research Excellence" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1", children: ["s1", "s2", "s3", "s4", "s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: "h-4 w-4 fill-primary text-primary"
                      },
                      k
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 justify-center mt-4", children: ["2021", "2022", "2023"].map((yr) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        className: "bg-primary/10 text-primary border-primary/20 text-xs",
                        children: yr
                      },
                      yr
                    )) })
                  ] })
                }
              )
            }
          )
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-section-title text-foreground mb-10", children: [
            "All ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Recognitions" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: awards.map((award, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.5 },
              "data-ocid": `awards.item.${i + 1}`,
              className: "group",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card-elevated rounded-xl p-6 h-full text-center border border-border/50 hover:border-primary/30 transition-smooth",
                  style: { boxShadow: "0 0 0 0 oklch(var(--primary) / 0)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-8 w-8 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20", children: award.year }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-1", children: award.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary mb-3 font-semibold", children: award.organization }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: award.description })
                  ]
                }
              )
            },
            award.id
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-t border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground text-center mb-10", children: "Industry Trust & Recognition" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: [
            {
              title: "Fortune 500 Partners",
              desc: "Trusted by global corporations for high-stakes patent research and IP strategy.",
              icon: Shield
            },
            {
              title: "Litigation Powerhouses",
              desc: "Providing litigation-grade prior art packages to top-tier law firms in patent disputes.",
              icon: Award
            },
            {
              title: "100+ Patents Written",
              desc: "Expert patent drafting with strategic claim sets for maximum protection and defensibility.",
              icon: Star
            }
          ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.5 },
              className: "bg-card-elevated rounded-xl p-6 flex gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm mb-1", children: item.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: item.desc })
                ] })
              ]
            },
            item.title
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: CONSULTATION_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": "awards.cta.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                  children: [
                    "Work With an Award-Winning Firm",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "ml-2 h-4 w-4" })
                  ]
                }
              )
            }
          ) })
        ] }) })
      ]
    }
  );
}
export {
  AwardsPage as default
};
