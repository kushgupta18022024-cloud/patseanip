import { j as jsxRuntimeExports } from "./index-C4y-22Bg.js";
import { L as Layout, f as teamMembers, m as motion, g as Linkedin, B as Button } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { E as ExternalLink } from "./external-link-CLZJ718J.js";
const CONSULTATION_URL = "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";
const memberStats = {
  "kunal-gupta": { patents: "100+", projects: "1,000+", experience: "10+" },
  "shikha-gupta": { patents: "50+", projects: "500+", experience: "5+" },
  "simon-john": { patents: "50+", projects: "500+", experience: "5+" }
};
function TeamPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Our Team",
      description: "Meet the PatseanIP team — expert IP researchers and patent specialists with decades of combined experience serving Fortune 500 companies and law firms.",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "script",
          {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ItemList",
                itemListElement: teamMembers.map((m, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  item: {
                    "@type": "Person",
                    name: m.name,
                    jobTitle: m.role,
                    worksFor: { "@type": "Organization", name: "PatseanIP" },
                    ...m.linkedin ? { sameAs: m.linkedin } : {}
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Our Team" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-hero text-foreground mb-4", children: [
                "Team of ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "IP Experts" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl leading-relaxed", children: "Premier IP professionals with engineering degrees, law qualifications, and deep technical expertise dedicated to protecting your innovations." })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12", children: teamMembers.map((member, i) => {
          const stats = memberStats[member.id];
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.article,
            {
              initial: { opacity: 0, y: 32 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.6 },
              className: "bg-card-elevated rounded-2xl overflow-hidden",
              "data-ocid": `team.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 border-r border-border/50 p-8 flex flex-col items-center text-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-36 h-36 rounded-2xl overflow-hidden bg-muted border-2 border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: member.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary font-semibold text-sm mt-1", children: member.role })
                  ] }),
                  member.linkedin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: member.linkedin,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": `team.linkedin.${i + 1}`,
                      className: "flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-smooth border border-border/50 rounded-lg px-3 py-2 w-full justify-center",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { className: "h-3.5 w-3.5" }),
                        "LinkedIn Profile",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3 w-3" })
                      ]
                    }
                  ),
                  stats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 w-full mt-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 rounded-lg p-2 text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-display font-bold text-accent-gold", children: stats.experience }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground leading-tight", children: "Yrs Exp" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 rounded-lg p-2 text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-display font-bold text-accent-gold", children: stats.patents }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground leading-tight", children: "Patents" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 rounded-lg p-2 text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-display font-bold text-accent-gold", children: stats.projects }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground leading-tight", children: "Projects" })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-3 p-8 space-y-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg mb-3", children: "Biography" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: member.bio })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-3", children: "Key Areas of Expertise" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-2", children: member.expertise.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-2 text-sm text-muted-foreground",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary shrink-0" }),
                          skill
                        ]
                      },
                      skill
                    )) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: CONSULTATION_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": `team.consult.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                          children: [
                            "Book Consultation with ",
                            member.name.split(" ")[0]
                          ]
                        }
                      )
                    }
                  )
                ] })
              ] })
            },
            member.id
          );
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-t border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-4", children: "Ready to Work With Our Experts?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Schedule a consultation with our IP research team to discuss your patent or trademark needs." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: CONSULTATION_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": "team.book_consultation.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8",
                  children: "Book a Free Consultation"
                }
              )
            }
          )
        ] }) })
      ]
    }
  );
}
export {
  TeamPage as default
};
