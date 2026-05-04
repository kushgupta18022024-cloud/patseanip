import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-C4y-22Bg.js";
import { c as createLucideIcon, L as Layout, m as motion, B as Button, p as patentServices, t as trademarkServices, d as defenseServices, a as testimonials, b as awards, P as Phone } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { A as ArrowRight } from "./arrow-right-VhDzJt8T.js";
import { S as Star } from "./star-dGSA6A7i.js";
import { S as Shield } from "./shield-B37P0KF7.js";
import { A as Award } from "./award-NAPxbU-j.js";
import { C as CircleCheckBig } from "./circle-check-big-DK819cRO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
const CONSULTATION_URL = "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "PatseanIP",
  description: "Litigation-grade IP research firm specializing in patent invalidation, FTO, infringement analysis, and trademark services. Trusted by Fortune 500 companies, law firms, and solo inventors.",
  url: "https://patseanip.com",
  foundingDate: "2019",
  founder: { "@type": "Person", name: "Kunal Gupta" },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "638/pn 12 Tridev Vihar Phase 4, Indira Nagar",
      addressLocality: "Lucknow",
      postalCode: "226015",
      addressCountry: "IN"
    },
    {
      "@type": "PostalAddress",
      streetAddress: "307 W 38th St, 16th Floor",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10018",
      addressCountry: "US"
    }
  ],
  telephone: ["+18287984230", "+916387620657"],
  email: "kunal.gupta@patseanip.com",
  areaServed: "Worldwide",
  serviceType: [
    "Patent Research",
    "Patent Invalidation",
    "Freedom to Operate",
    "Patent Drafting",
    "Trademark Search",
    "Trademark Filing"
  ]
};
const PRICING_TABLE = [
  {
    service: "Patentability Search",
    price: "From $250",
    deliverables: "Prior art report + patentability opinion",
    timeline: "3–5 business days"
  },
  {
    service: "Patent Invalidation Search",
    price: "From $350",
    deliverables: "Comprehensive prior art package + claim mapping",
    timeline: "5–7 business days"
  },
  {
    service: "Freedom to Operate (FTO) Search",
    price: "From $400",
    deliverables: "FTO report + risk-ranked analysis",
    timeline: "5–7 business days"
  },
  {
    service: "Patent Infringement Analysis & EoU",
    price: "From $300",
    deliverables: "Element-by-element claim charts + evidence",
    timeline: "4–6 business days"
  },
  {
    service: "Patent Drafting (Provisional)",
    price: "From $500",
    deliverables: "Provisional application + claims + drawings",
    timeline: "7–10 business days"
  },
  {
    service: "Patent Filing (Globally)",
    price: "From $200",
    deliverables: "Filing management + prosecution support",
    timeline: "Ongoing"
  },
  {
    service: "Trademark Search",
    price: "From $150",
    deliverables: "Clearance report + availability opinion",
    timeline: "2–3 business days"
  },
  {
    service: "Trademark Filing",
    price: "From $200",
    deliverables: "Application filing + prosecution support",
    timeline: "2–4 business days"
  }
];
function AnimatedCounter({
  target,
  suffix = ""
}) {
  const [count, setCount] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const started = reactExports.useRef(false);
  reactExports.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, className: "tabular-nums", children: [
    count.toLocaleString(),
    suffix
  ] });
}
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 }
  })
};
function ServiceCard({
  service,
  index,
  ocidPrefix
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      custom: index,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once: true },
      variants: cardVariants,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: service.slug, "data-ocid": `${ocidPrefix}.item.${index + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card-elevated rounded-xl p-6 h-full hover:border-primary/50 transition-smooth hover:-translate-y-1 group cursor-pointer flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-3", children: service.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground group-hover:text-primary transition-smooth mb-2", children: service.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4 leading-relaxed flex-1", children: service.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AnimatedCounter,
              {
                target: Number.parseInt(service.count),
                suffix: "+"
              }
            ),
            " ",
            service.countLabel
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-smooth" })
        ] })
      ] }) })
    }
  );
}
function PayPalSection() {
  const containerRef = reactExports.useRef(null);
  const initialized = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (initialized.current || !containerRef.current) return;
    initialized.current = true;
    const existing = document.getElementById("paypal-sdk-home");
    if (existing) {
      initButtons();
      return;
    }
    const sdkScript = document.createElement("script");
    sdkScript.id = "paypal-sdk-home";
    sdkScript.src = "https://www.paypal.com/sdk/js?client-id=AY4tfh41Sr9ncm6EpsXDZ_eTrSVftTV5GiUGfvosBKD9xFfEq1yNrygisoat4gjC4KdEBKoUiY5AuN3t&currency=USD";
    sdkScript.async = true;
    sdkScript.onload = initButtons;
    document.head.appendChild(sdkScript);
    function initButtons() {
      const win = window;
      if (win.paypal && document.getElementById("paypal-btn-home")) {
        win.paypal.Buttons({
          createOrder: (_data, actions) => {
            const select = document.getElementById(
              "home-paypal-amount"
            );
            const amount = select ? select.value : "50";
            return actions.order.create({
              purchase_units: [{ amount: { value: amount } }]
            });
          },
          onApprove: (_data, actions) => {
            return actions.order.capture().then((details) => {
              alert(
                `Payment successful! Thank you ${details.payer.name.given_name}`
              );
              window.location.href = "/thank-you";
            });
          },
          onError: (err) => {
            alert("Payment failed. Please try again.");
            console.log(err);
          }
        }).render("#paypal-btn-home");
      }
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: containerRef, className: "max-w-md mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "home.payment.panel",
      className: "bg-card-elevated rounded-2xl p-8 text-center border border-primary/20",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Pay for Service" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Select your service and pay securely" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: "home-paypal-amount",
            defaultValue: "50",
            className: "w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-primary/50",
            "data-ocid": "home.payment.service.select",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "50", children: "Patent Consultation — $50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "100", children: "Patent Filing Support — $100" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "150", children: "Invalidation Search — $150" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "paypal-btn-home" })
      ]
    }
  ) });
}
function HomePage() {
  const [showFloating, setShowFloating] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(JSON_LD);
    document.head.appendChild(script);
    const handleScroll = () => setShowFloating(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      document.head.removeChild(script);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Home",
      description: "PatseanIP — Litigation-grade IP research, delivered with surgical precision. Trusted by Fortune 500 companies, law firms, and inventors globally.",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "relative overflow-hidden bg-background",
            "data-ocid": "hero.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.72_0.18_70/0.12)_0%,transparent_60%)] pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.68_0.14_40/0.06)_0%,transparent_50%)] pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: -32 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.7 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Founded 2019 · Trusted Globally" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-hero text-foreground mb-6", children: [
                        "Litigation-Grade IP Research,",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Delivered with Surgical Precision" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground mb-8 leading-relaxed", children: "PatseanIP is a boutique research firm trusted by Fortune 500 companies, prosecution-focused firms, litigation powerhouses, and solo inventors across the globe. Founded in 2019 by Mr. Kunal Gupta." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "a",
                          {
                            href: CONSULTATION_URL,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                size: "lg",
                                className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                                "data-ocid": "hero.book_consultation.button",
                                children: [
                                  "Book Consultation",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                                ]
                              }
                            )
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#patent-services", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            size: "lg",
                            variant: "outline",
                            className: "border-border hover:border-primary hover:text-primary",
                            "data-ocid": "hero.view_services.button",
                            children: "View Services"
                          }
                        ) })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, x: 32 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.7, delay: 0.2 },
                    className: "hidden lg:block",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: "/assets/generated/hero-patent-research.dim_1200x600.jpg",
                        alt: "PatseanIP — Litigation-Grade IP Research",
                        className: "rounded-2xl shadow-2xl w-full object-cover border border-border/50 max-h-[420px]",
                        onError: (e) => {
                          e.target.src = "/assets/images/placeholder.svg";
                        }
                      }
                    )
                  }
                )
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "bg-card border-y border-border",
            "data-ocid": "stats.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-8", children: [
              {
                value: 1e4,
                label: "Patent Invalidation Searches",
                suffix: "+"
              },
              { value: 1e4, label: "FTO Searches", suffix: "+" },
              { value: 15e3, label: "Infringement Analyses", suffix: "+" },
              { value: 5e3, label: "Patentability Searches", suffix: "+" }
            ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl font-display font-bold text-primary mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { target: s.value, suffix: s.suffix }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground leading-tight", children: s.label })
            ] }, s.label)) }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "patent-services",
            className: "bg-background py-20",
            "data-ocid": "patent-services.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Patent Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Expert Patent Research & Prosecution" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground max-w-2xl", children: "Comprehensive patent services from prior art research through filing and prosecution — globally." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: patentServices.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ServiceCard,
                {
                  service,
                  index: i,
                  ocidPrefix: "patent-services"
                },
                service.id
              )) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "trademark-services",
            className: "bg-muted/30 py-20 border-y border-border",
            "data-ocid": "trademark-services.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-accent/10 text-accent border-accent/20 text-xs uppercase tracking-wider", children: "Trademark Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Trademark Search & Protection" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground max-w-2xl", children: "Comprehensive trademark clearance, filing, and watch services across global trademark offices." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: trademarkServices.slice(0, 6).map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ServiceCard,
                {
                  service,
                  index: i,
                  ocidPrefix: "trademark-services"
                },
                service.id
              )) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "patent-defense",
            className: "bg-background py-20",
            "data-ocid": "defense.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Patent Defense" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Patent Defense Options" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground max-w-2xl", children: "Strategic defense services to challenge and invalidate patents across PTAB proceedings and federal courts." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: defenseServices.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ServiceCard,
                {
                  service,
                  index: i,
                  ocidPrefix: "defense"
                },
                service.id
              )) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "pricing",
            className: "bg-muted/30 py-20 border-y border-border",
            "data-ocid": "pricing.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Pricing" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Transparent Service Pricing" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground max-w-2xl mx-auto", children: "Starting prices for common services. Contact us for custom quotes based on complexity and scope." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.6 },
                  className: "overflow-hidden rounded-2xl border border-border",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary/10 border-b border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-6 py-4 font-display font-semibold text-foreground", children: "Service" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-6 py-4 font-display font-semibold text-foreground", children: "Starting Price" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-6 py-4 font-display font-semibold text-foreground hidden md:table-cell", children: "Deliverables" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-6 py-4 font-display font-semibold text-foreground hidden sm:table-cell", children: "Timeline" })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: PRICING_TABLE.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "tr",
                      {
                        className: `border-b border-border last:border-0 transition-smooth hover:bg-primary/5 ${i % 2 === 0 ? "bg-card" : "bg-background"}`,
                        "data-ocid": `pricing.item.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 font-medium text-foreground", children: row.service }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-primary font-semibold", children: row.price }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-muted-foreground hidden md:table-cell", children: row.deliverables }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-muted-foreground hidden sm:table-cell", children: row.timeline })
                        ]
                      },
                      row.service
                    )) })
                  ] }) })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-4", children: [
                "* All prices in USD. Final pricing depends on complexity and technical domain.",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "text-primary hover:underline", children: "Contact us for a custom quote →" })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", "data-ocid": "testimonials.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Testimonials" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Client Success Stories" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/testimonials", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "hidden sm:flex border-border hover:border-primary hover:text-primary",
                "data-ocid": "testimonials.view_all.button",
                children: [
                  "View All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: testimonials.slice(0, 4).map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              custom: i,
              initial: "hidden",
              whileInView: "visible",
              viewport: { once: true },
              variants: cardVariants,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/testimonials",
                  "data-ocid": `testimonials.item.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card-elevated rounded-xl p-6 h-full hover:border-primary/50 transition-smooth group cursor-pointer", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-3", children: Array.from({ length: t.rating }, (_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: "h-4 w-4 fill-primary text-primary"
                      },
                      `star-${t.id}-${j}`
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-sm text-muted-foreground leading-relaxed mb-4 italic line-clamp-3", children: [
                      '"',
                      t.quote,
                      '"'
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-sm flex-shrink-0", children: t.name.charAt(0) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-foreground truncate", children: t.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
                          t.role,
                          ", ",
                          t.company
                        ] })
                      ] })
                    ] })
                  ] })
                }
              )
            },
            t.id
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "bg-muted/30 py-20 border-y border-border",
            "data-ocid": "awards.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Recognition" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Awards" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/awards", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "hidden sm:flex border-border hover:border-primary hover:text-primary",
                    "data-ocid": "awards.see_all.button",
                    children: [
                      "See All Awards ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                    ]
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: awards.map((award, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  custom: i,
                  initial: "hidden",
                  whileInView: "visible",
                  viewport: { once: true },
                  variants: cardVariants,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "bg-card-elevated rounded-xl p-6 h-full border border-primary/20",
                      "data-ocid": `awards.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-6 w-6 text-primary" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs mb-1", children: award.year }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base leading-tight", children: award.title })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2 font-medium", children: award.organization }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed line-clamp-3", children: award.description })
                      ]
                    }
                  )
                },
                award.id
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/bizz-award-poster.dim_600x400.jpg",
                  alt: "BIZZ Award — World Confederation of Businesses",
                  className: "w-full max-h-64 object-cover rounded-2xl border border-border/50",
                  onError: (e) => {
                    e.target.style.display = "none";
                  }
                }
              ) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Our Differentiators" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Why PatseanIP?" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [
            {
              icon: Shield,
              title: "Technical Degrees",
              desc: "Our researchers hold engineering and IP law degrees, ensuring deep technical understanding across all domains."
            },
            {
              icon: Star,
              title: "Exhaustive Methodologies",
              desc: "We combine manual classification, keyword, assignee, and Boolean searches across 10+ premium databases."
            },
            {
              icon: Award,
              title: "Actionable Reporting",
              desc: "Every report includes strategic recommendations and next steps — not just raw search results."
            }
          ].map(({ icon: Icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              custom: i,
              initial: "hidden",
              whileInView: "visible",
              viewport: { once: true },
              variants: cardVariants,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card-elevated rounded-xl p-6 h-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: desc })
              ] })
            },
            title
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "payment",
            className: "bg-muted/30 py-20 border-y border-border",
            "data-ocid": "payment.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Secure Payment" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground", children: "Pay for Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground max-w-2xl mx-auto", children: "Securely pay for research services using PayPal. Fast, encrypted, and trusted by clients worldwide." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PayPalSection, {})
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-section-title text-foreground mb-4", children: "Ready to Protect Your Innovation?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 text-lg", children: "Schedule a free consultation with our IP experts today." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: CONSULTATION_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "lg",
                        className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                        "data-ocid": "cta.book_consultation.button",
                        children: [
                          "Book a Free Consultation",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    variant: "outline",
                    className: "border-border hover:border-primary hover:text-primary",
                    "data-ocid": "cta.contact.button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "mr-2 h-4 w-4" }),
                      "Contact Us"
                    ]
                  }
                ) })
              ] })
            ]
          }
        ) }) }),
        showFloating && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: 20 },
            className: "fixed bottom-20 right-4 z-40 sm:bottom-6 sm:right-6",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: CONSULTATION_URL, target: "_blank", rel: "noopener noreferrer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "lg",
                className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-2xl rounded-full px-6",
                "data-ocid": "floating.book_consultation.button",
                children: [
                  "Book Consultation",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                ]
              }
            ) })
          }
        )
      ]
    }
  );
}
export {
  HomePage as default
};
