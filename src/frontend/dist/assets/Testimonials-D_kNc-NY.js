import { j as jsxRuntimeExports } from "./index-C4y-22Bg.js";
import { c as createLucideIcon, L as Layout, a as testimonials, m as motion, B as Button } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { S as Star } from "./star-dGSA6A7i.js";
import { A as ArrowRight } from "./arrow-right-VhDzJt8T.js";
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
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
];
const Quote = createLucideIcon("quote", __iconNode);
const CONSULTATION_URL = "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";
const testimonialContext = {
  "ryan-taylor": {
    service: "Patent Invalidation Search",
    context: "Hogg Outfitters engaged PatseanIP for multiple patent invalidation projects over the course of their IP litigation strategy. The team provided thorough, well-documented prior art reports that were instrumental in supporting their legal position."
  },
  "laura-smith": {
    service: "Trademark & IP Strategy",
    context: "BrainLinx turned to PatseanIP for comprehensive IP protection of their brand assets. From trademark searches to filing strategy, PatseanIP delivered expert guidance that gave the team confidence in their IP position."
  },
  "scott-anderson": {
    service: "Patent Infringement Defense",
    context: "Scott Anderson faced a patent infringement claim and needed expert guidance through the defense process. Kunal Gupta and the PatseanIP team provided step-by-step support, from prior art searching to coordinating with legal counsel."
  },
  "samuel-imgrueth": {
    service: "Patent Invalidation — Litigation Support",
    context: "Samuel Imgrueth's patent infringement lawsuit was dismissed after PatseanIP's invalidation search report identified decisive prior art. The comprehensive report provided the technical foundation that contributed directly to the case outcome."
  }
};
function TestimonialsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Client Testimonials",
      description: "Read what clients say about PatseanIP — trusted by Fortune 500 companies, litigation firms, and inventors worldwide. 5-star rated patent and trademark research.",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "script",
          {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ItemList",
                name: "PatseanIP Client Reviews",
                itemListElement: testimonials.map((t, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  item: {
                    "@type": "Review",
                    reviewRating: {
                      "@type": "Rating",
                      ratingValue: t.rating,
                      bestRating: 5
                    },
                    author: {
                      "@type": "Person",
                      name: t.name
                    },
                    reviewBody: t.quote,
                    itemReviewed: {
                      "@type": "Organization",
                      name: "PatseanIP"
                    }
                  }
                }))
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Client Success Stories" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-hero text-foreground mb-4", children: [
                "Trusted by",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Inventors & Law Firms" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl leading-relaxed", children: "Read what Fortune 500 legal teams, litigation firms, and independent inventors say about working with PatseanIP." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: ["s1", "s2", "s3", "s4", "s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-5 w-5 fill-primary text-primary" }, k)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "5.0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "— Based on all client reviews" })
              ] })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: testimonials.map((t, i) => {
          const ctx = testimonialContext[t.id];
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.article,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.5 },
              "data-ocid": `testimonials.item.${i + 1}`,
              className: "group",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card-elevated rounded-2xl p-8 h-full border border-border/50 hover:border-primary/30 transition-smooth flex flex-col gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
                  ctx && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs shrink-0", children: ctx.service }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 shrink-0", children: Array.from({ length: t.rating }, (_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: "h-3.5 w-3.5 fill-primary text-primary"
                    },
                    `star-${t.id}-${j}`
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "h-8 w-8 text-primary/20 absolute -top-1 -left-1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-foreground/80 leading-relaxed italic text-base pl-6", children: [
                    "“",
                    t.quote,
                    "”"
                  ] })
                ] }),
                ctx && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: ctx.context }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 pt-2 border-t border-border/50 mt-auto", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-display font-bold text-lg shrink-0", children: t.name.charAt(0) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-foreground text-sm", children: t.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
                      t.role,
                      t.company !== "Independent" ? `, ${t.company}` : ""
                    ] })
                  ] })
                ] })
              ] })
            },
            t.id
          );
        }) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-t border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-4", children: "Join Our Growing List of Happy Clients" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 max-w-xl mx-auto", children: "From solo inventors to Fortune 500 legal departments — PatseanIP delivers litigation-grade IP research with surgical precision." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: CONSULTATION_URL, target: "_blank", rel: "noopener noreferrer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
              "data-ocid": "testimonials.book_consultation.button",
              children: [
                "Schedule Your Free Consultation",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
              ]
            }
          ) })
        ] }) })
      ]
    }
  );
}
export {
  TestimonialsPage as default
};
