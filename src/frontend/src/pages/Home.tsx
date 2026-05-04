import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  awards,
  defenseServices,
  patentServices,
  stats,
  testimonials,
  trademarkServices,
} from "@/data/services";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle,
  Phone,
  Shield,
  Star,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const CONSULTATION_URL =
  "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "PatseanIP",
  description:
    "Litigation-grade IP research firm specializing in patent invalidation, FTO, infringement analysis, and trademark services. Trusted by Fortune 500 companies, law firms, and solo inventors.",
  url: "https://patseanip.com",
  foundingDate: "2019",
  founder: { "@type": "Person", name: "Kunal Gupta" },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "638/pn 12 Tridev Vihar Phase 4, Indira Nagar",
      addressLocality: "Lucknow",
      postalCode: "226015",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "307 W 38th St, 16th Floor",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10018",
      addressCountry: "US",
    },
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
    "Trademark Filing",
  ],
};

const PRICING_TABLE = [
  {
    service: "Patentability Search",
    price: "From $250",
    deliverables: "Prior art report + patentability opinion",
    timeline: "3–5 business days",
  },
  {
    service: "Patent Invalidation Search",
    price: "From $350",
    deliverables: "Comprehensive prior art package + claim mapping",
    timeline: "5–7 business days",
  },
  {
    service: "Freedom to Operate (FTO) Search",
    price: "From $400",
    deliverables: "FTO report + risk-ranked analysis",
    timeline: "5–7 business days",
  },
  {
    service: "Patent Infringement Analysis & EoU",
    price: "From $300",
    deliverables: "Element-by-element claim charts + evidence",
    timeline: "4–6 business days",
  },
  {
    service: "Patent Drafting (Provisional)",
    price: "From $500",
    deliverables: "Provisional application + claims + drawings",
    timeline: "7–10 business days",
  },
  {
    service: "Patent Filing (Globally)",
    price: "From $200",
    deliverables: "Filing management + prosecution support",
    timeline: "Ongoing",
  },
  {
    service: "Trademark Search",
    price: "From $150",
    deliverables: "Clearance report + availability opinion",
    timeline: "2–3 business days",
  },
  {
    service: "Trademark Filing",
    price: "From $200",
    deliverables: "Application filing + prosecution support",
    timeline: "2–4 business days",
  },
];

function AnimatedCounter({
  target,
  suffix = "",
}: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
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
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

function ServiceCard({
  service,
  index,
  ocidPrefix,
}: {
  service: {
    id: string;
    title: string;
    slug: string;
    icon: string;
    description: string;
    count: string;
    countLabel: string;
  };
  index: number;
  ocidPrefix: string;
}) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={cardVariants}
    >
      <Link to={service.slug} data-ocid={`${ocidPrefix}.item.${index + 1}`}>
        <div className="bg-card-elevated rounded-xl p-6 h-full hover:border-primary/50 transition-smooth hover:-translate-y-1 group cursor-pointer flex flex-col">
          <div className="text-3xl mb-3">{service.icon}</div>
          <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-smooth mb-2">
            {service.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
            {service.description}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-semibold">
              <AnimatedCounter
                target={Number.parseInt(service.count)}
                suffix="+"
              />{" "}
              {service.countLabel}
            </Badge>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-smooth" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function PayPalSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current || !containerRef.current) return;
    initialized.current = true;

    const existing = document.getElementById("paypal-sdk-home");
    if (existing) {
      initButtons();
      return;
    }

    const sdkScript = document.createElement("script");
    sdkScript.id = "paypal-sdk-home";
    sdkScript.src =
      "https://www.paypal.com/sdk/js?client-id=AY4tfh41Sr9ncm6EpsXDZ_eTrSVftTV5GiUGfvosBKD9xFfEq1yNrygisoat4gjC4KdEBKoUiY5AuN3t&currency=USD";
    sdkScript.async = true;
    sdkScript.onload = initButtons;
    document.head.appendChild(sdkScript);

    function initButtons() {
      type PayPalWindow = Window & {
        paypal?: {
          Buttons: (opts: {
            createOrder: (
              data: unknown,
              actions: {
                order: {
                  create: (o: {
                    purchase_units: { amount: { value: string } }[];
                  }) => Promise<string>;
                };
              },
            ) => Promise<string>;
            onApprove: (
              data: unknown,
              actions: {
                order: {
                  capture: () => Promise<{
                    payer: { name: { given_name: string } };
                  }>;
                };
              },
            ) => Promise<void>;
            onError: (err: unknown) => void;
          }) => { render: (selector: string) => void };
        };
      };
      const win = window as PayPalWindow;
      if (win.paypal && document.getElementById("paypal-btn-home")) {
        win.paypal
          .Buttons({
            createOrder: (_data, actions) => {
              const select = document.getElementById(
                "home-paypal-amount",
              ) as HTMLSelectElement | null;
              const amount = select ? select.value : "50";
              return actions.order.create({
                purchase_units: [{ amount: { value: amount } }],
              });
            },
            onApprove: (_data, actions) => {
              return actions.order.capture().then((details) => {
                alert(
                  `Payment successful! Thank you ${details.payer.name.given_name}`,
                );
                window.location.href = "/thank-you";
              });
            },
            onError: (err) => {
              alert("Payment failed. Please try again.");
              console.log(err);
            },
          })
          .render("#paypal-btn-home");
      }
    }
  }, []);

  return (
    <div ref={containerRef} className="max-w-md mx-auto">
      <div
        data-ocid="home.payment.panel"
        className="bg-card-elevated rounded-2xl p-8 text-center border border-primary/20"
      >
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-6 w-6 text-primary" />
        </div>
        <h3 className="font-display font-bold text-2xl text-foreground mb-2">
          Pay for Service
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Select your service and pay securely
        </p>
        <select
          id="home-paypal-amount"
          defaultValue="50"
          className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-primary/50"
          data-ocid="home.payment.service.select"
        >
          <option value="50">Patent Consultation — $50</option>
          <option value="100">Patent Filing Support — $100</option>
          <option value="150">Invalidation Search — $150</option>
        </select>
        <div id="paypal-btn-home" />
      </div>
    </div>
  );
}

export default function HomePage() {
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    // JSON-LD schema injection
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(JSON_LD);
    document.head.appendChild(script);

    // Floating CTA on scroll
    const handleScroll = () => setShowFloating(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.head.removeChild(script);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Layout
      title="Home"
      description="PatseanIP — Litigation-grade IP research, delivered with surgical precision. Trusted by Fortune 500 companies, law firms, and inventors globally."
    >
      {/* JSON-LD meta title override */}
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-background"
        data-ocid="hero.section"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.72_0.18_70/0.12)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.68_0.14_40/0.06)_0%,transparent_50%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
                Founded 2019 · Trusted Globally
              </Badge>
              <h1 className="text-hero text-foreground mb-6">
                Litigation-Grade IP Research,{" "}
                <span className="text-accent-gold">
                  Delivered with Surgical Precision
                </span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                PatseanIP is a boutique research firm trusted by Fortune 500
                companies, prosecution-focused firms, litigation powerhouses,
                and solo inventors across the globe. Founded in 2019 by Mr.
                Kunal Gupta.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                    data-ocid="hero.book_consultation.button"
                  >
                    Book Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
                <a href="#patent-services">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-border hover:border-primary hover:text-primary"
                    data-ocid="hero.view_services.button"
                  >
                    View Services
                  </Button>
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <img
                src="/assets/generated/hero-patent-research.dim_1200x600.jpg"
                alt="PatseanIP — Litigation-Grade IP Research"
                className="rounded-2xl shadow-2xl w-full object-cover border border-border/50 max-h-[420px]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/images/placeholder.svg";
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="bg-card border-y border-border"
        data-ocid="stats.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                value: 10000,
                label: "Patent Invalidation Searches",
                suffix: "+",
              },
              { value: 10000, label: "FTO Searches", suffix: "+" },
              { value: 15000, label: "Infringement Analyses", suffix: "+" },
              { value: 5000, label: "Patentability Searches", suffix: "+" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl font-display font-bold text-primary mb-1">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-muted-foreground leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patent Services */}
      <section
        id="patent-services"
        className="bg-background py-20"
        data-ocid="patent-services.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Patent Services
            </Badge>
            <h2 className="text-section-title text-foreground">
              Expert Patent Research & Prosecution
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Comprehensive patent services from prior art research through
              filing and prosecution — globally.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {patentServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                ocidPrefix="patent-services"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trademark Services */}
      <section
        id="trademark-services"
        className="bg-muted/30 py-20 border-y border-border"
        data-ocid="trademark-services.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <Badge className="mb-3 bg-accent/10 text-accent border-accent/20 text-xs uppercase tracking-wider">
              Trademark Services
            </Badge>
            <h2 className="text-section-title text-foreground">
              Trademark Search & Protection
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Comprehensive trademark clearance, filing, and watch services
              across global trademark offices.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trademarkServices.slice(0, 6).map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                ocidPrefix="trademark-services"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Patent Defense */}
      <section
        id="patent-defense"
        className="bg-background py-20"
        data-ocid="defense.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Patent Defense
            </Badge>
            <h2 className="text-section-title text-foreground">
              Patent Defense Options
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Strategic defense services to challenge and invalidate patents
              across PTAB proceedings and federal courts.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {defenseServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                ocidPrefix="defense"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section
        id="pricing"
        className="bg-muted/30 py-20 border-y border-border"
        data-ocid="pricing.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Pricing
            </Badge>
            <h2 className="text-section-title text-foreground">
              Transparent Service Pricing
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Starting prices for common services. Contact us for custom quotes
              based on complexity and scope.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl border border-border"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary/10 border-b border-border">
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">
                      Service
                    </th>
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">
                      Starting Price
                    </th>
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground hidden md:table-cell">
                      Deliverables
                    </th>
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground hidden sm:table-cell">
                      Timeline
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_TABLE.map((row, i) => (
                    <tr
                      key={row.service}
                      className={`border-b border-border last:border-0 transition-smooth hover:bg-primary/5 ${
                        i % 2 === 0 ? "bg-card" : "bg-background"
                      }`}
                      data-ocid={`pricing.item.${i + 1}`}
                    >
                      <td className="px-6 py-4 font-medium text-foreground">
                        {row.service}
                      </td>
                      <td className="px-6 py-4 text-primary font-semibold">
                        {row.price}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground hidden md:table-cell">
                        {row.deliverables}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground hidden sm:table-cell">
                        {row.timeline}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
          <p className="text-center text-xs text-muted-foreground mt-4">
            * All prices in USD. Final pricing depends on complexity and
            technical domain.{" "}
            <Link to="/contact" className="text-primary hover:underline">
              Contact us for a custom quote →
            </Link>
          </p>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="bg-background py-20" data-ocid="testimonials.section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
                Testimonials
              </Badge>
              <h2 className="text-section-title text-foreground">
                Client Success Stories
              </h2>
            </div>
            <Link to="/testimonials">
              <Button
                variant="outline"
                className="hidden sm:flex border-border hover:border-primary hover:text-primary"
                data-ocid="testimonials.view_all.button"
              >
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((t, i) => (
              <motion.div
                key={t.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
              >
                <Link
                  to="/testimonials"
                  data-ocid={`testimonials.item.${i + 1}`}
                >
                  <div className="bg-card-elevated rounded-xl p-6 h-full hover:border-primary/50 transition-smooth group cursor-pointer">
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: t.rating }, (_, j) => (
                        <Star
                          key={`star-${t.id}-${j}`}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <blockquote className="text-sm text-muted-foreground leading-relaxed mb-4 italic line-clamp-3">
                      "{t.quote}"
                    </blockquote>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-sm flex-shrink-0">
                        {t.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-foreground truncate">
                          {t.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {t.role}, {t.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Preview */}
      <section
        className="bg-muted/30 py-20 border-y border-border"
        data-ocid="awards.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
                Recognition
              </Badge>
              <h2 className="text-section-title text-foreground">Awards</h2>
            </div>
            <Link to="/awards">
              <Button
                variant="outline"
                className="hidden sm:flex border-border hover:border-primary hover:text-primary"
                data-ocid="awards.see_all.button"
              >
                See All Awards <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award, i) => (
              <motion.div
                key={award.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
              >
                <div
                  className="bg-card-elevated rounded-xl p-6 h-full border border-primary/20"
                  data-ocid={`awards.item.${i + 1}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Trophy className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-xs mb-1">
                        {award.year}
                      </Badge>
                      <h3 className="font-display font-bold text-foreground text-base leading-tight">
                        {award.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 font-medium">
                    {award.organization}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {award.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl overflow-hidden">
            <img
              src="/assets/generated/bizz-award-poster.dim_600x400.jpg"
              alt="BIZZ Award — World Confederation of Businesses"
              className="w-full max-h-64 object-cover rounded-2xl border border-border/50"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Our Differentiators
            </Badge>
            <h2 className="text-section-title text-foreground">
              Why PatseanIP?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "Technical Degrees",
                desc: "Our researchers hold engineering and IP law degrees, ensuring deep technical understanding across all domains.",
              },
              {
                icon: Star,
                title: "Exhaustive Methodologies",
                desc: "We combine manual classification, keyword, assignee, and Boolean searches across 10+ premium databases.",
              },
              {
                icon: Award,
                title: "Actionable Reporting",
                desc: "Every report includes strategic recommendations and next steps — not just raw search results.",
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
              >
                <div className="bg-card-elevated rounded-xl p-6 h-full">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PayPal Payment Section */}
      <section
        id="payment"
        className="bg-muted/30 py-20 border-y border-border"
        data-ocid="payment.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Secure Payment
            </Badge>
            <h2 className="text-section-title text-foreground">
              Pay for Services
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Securely pay for research services using PayPal. Fast, encrypted,
              and trusted by clients worldwide.
            </p>
          </div>
          <PayPalSection />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-background py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-section-title text-foreground mb-4">
              Ready to Protect Your Innovation?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Schedule a free consultation with our IP experts today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                  data-ocid="cta.book_consultation.button"
                >
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:border-primary hover:text-primary"
                  data-ocid="cta.contact.button"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating CTA */}
      {showFloating && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-20 right-4 z-40 sm:bottom-6 sm:right-6"
        >
          <a href={CONSULTATION_URL} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-2xl rounded-full px-6"
              data-ocid="floating.book_consultation.button"
            >
              Book Consultation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </motion.div>
      )}
    </Layout>
  );
}
