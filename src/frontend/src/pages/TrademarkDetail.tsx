import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trademarkServices } from "@/data/services";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  FileText,
  Shield,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

const CONSULTATION_URL =
  "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";

// Rich SEO content per service slug
const serviceContent: Record<
  string,
  {
    why: string;
    whatWeDeliver: string[];
    deliverables: string[];
    timeline: string;
    seoKeywords: string;
  }
> = {
  search: {
    why: "Before investing in a brand, you need to know whether the mark is available. A comprehensive trademark clearance search protects you from costly disputes, oppositions, and forced rebrands. PatseanIP's search covers USPTO, EUIPO, WIPO, national trademark offices, and common-law sources to give you a complete risk picture before you file.",
    whatWeDeliver: [
      "Full USPTO TESS + TSDR database search",
      "EUIPO, WIPO, and national trademark office searches",
      "Common law sources: business directories, domain registrations, social media handles",
      "Confusingly similar phonetic and design variant analysis",
      "Risk-stratified clearance opinion with next-step recommendations",
    ],
    deliverables: [
      "Comprehensive search report (typically 30\u201360 pages)",
      "Risk assessment matrix by class and territory",
      "Clearance opinion memorandum",
      "Recommended filing strategy and class selection",
    ],
    timeline:
      "5\u20137 business days for standard searches; 2\u20133 days for expedited.",
    seoKeywords:
      "trademark clearance search, trademark availability check, USPTO trademark search, brand name availability",
  },
  filing: {
    why: "Trademark registration grants you exclusive rights to your brand across your jurisdiction, creating a presumption of ownership and enabling enforcement against infringers. PatseanIP manages the entire registration process \u2014 from strategic classification advice through final registration certificate \u2014 across all major global trademark offices.",
    whatWeDeliver: [
      "Nice Classification analysis for all goods and services",
      "USPTO, IP India, EUIPO, and WIPO (Madrid Protocol) filings",
      "Specimen preparation and submission guidance",
      "Prosecution management through to registration",
      "Office action response (where included)",
    ],
    deliverables: [
      "Prepared trademark application",
      "Filing confirmation and serial number",
      "Prosecution status reporting",
      "Registration certificate upon grant",
    ],
    timeline:
      "Filing within 5\u20137 business days of engagement; prosecution timeline varies by office (USPTO: 8\u201312 months typical).",
    seoKeywords:
      "trademark filing service, trademark registration attorney, USPTO trademark application, Madrid Protocol filing",
  },
  "office-action": {
    why: "Receiving an office action from the USPTO or any trademark office does not mean rejection \u2014 it means the examiner has concerns requiring a professional response. PatseanIP's expert team crafts compelling arguments and evidence packages to overcome refusals, with an industry-leading success rate in advancing applications toward registration.",
    whatWeDeliver: [
      "Full analysis of all grounds of refusal",
      "Likelihood of confusion arguments with supporting case law",
      "Evidence of acquired distinctiveness (if applicable)",
      "Consent agreements and coexistence strategies",
      "Response filing within deadline",
    ],
    deliverables: [
      "Comprehensive office action response brief",
      "Supporting evidence appendices",
      "Amended identification of goods/services (if needed)",
      "Filed response confirmation",
    ],
    timeline:
      "Response drafts delivered within 7\u201310 business days; filed before USPTO 3-month statutory deadline.",
    seoKeywords:
      "trademark office action response, USPTO refusal response, likelihood of confusion response, trademark prosecution",
  },
  renewal: {
    why: "Trademark registrations require periodic maintenance filings to remain in force. Missing a Section 8 Declaration, Section 15 Affidavit, or renewal deadline can result in cancellation \u2014 wiping out years of brand equity. PatseanIP tracks all your renewal deadlines and manages filings proactively, so you never risk losing your mark.",
    whatWeDeliver: [
      "Centralized deadline monitoring across all registered marks",
      "Section 8 (Declaration of Use) preparation and filing",
      "Section 15 (Incontestability) affidavit preparation",
      "Section 9 renewal application (10-year renewals)",
      "International renewal management under Madrid Protocol",
    ],
    deliverables: [
      "Renewal filing confirmation",
      "Updated registration certificate",
      "Portfolio maintenance calendar",
      "Proof of use specimen (where required)",
    ],
    timeline:
      "Filings initiated 6 months before deadline; completed well within USPTO\u2019s 1-year grace window.",
    seoKeywords:
      "trademark renewal service, Section 8 affidavit, trademark maintenance filing, keep trademark active",
  },
  watch: {
    why: "Registration alone does not protect your brand \u2014 ongoing vigilance is essential. Third parties file infringing marks daily, and if you do not oppose them within the statutory window (30 days in the US), you may lose your right to challenge. PatseanIP\u2019s trademark watch service monitors global trademark databases continuously and alerts you to potential conflicts before they become threats.",
    whatWeDeliver: [
      "Real-time monitoring of USPTO, EUIPO, WIPO, and 100+ national trademark databases",
      "Phonetic, visual, and conceptual similarity screening",
      "Weekly alert reports with conflict analysis",
      "Prioritized risk assessment for each flagged mark",
      "Opposition filing support when needed",
    ],
    deliverables: [
      "Monthly trademark watch report",
      "Immediate alerts for high-risk conflicts",
      "Risk-ranked threat assessment",
      "Recommended action plan per alert",
    ],
    timeline:
      "Monitoring begins within 48 hours of engagement; reports delivered monthly or on detection.",
    seoKeywords:
      "trademark watch service, trademark monitoring, brand protection monitoring, trademark conflict alert",
  },
  opposition: {
    why: "When a potentially confusing mark enters the publication phase, you have a limited window to oppose registration. Failure to act can result in that competing mark gaining legal rights that undermine your brand. PatseanIP provides end-to-end support for TTAB opposition and cancellation proceedings, from evidentiary strategy through final briefing.",
    whatWeDeliver: [
      "Opposition and cancellation petition preparation and filing",
      "TTAB inter partes proceedings management",
      "Evidence of use and priority documentation",
      "Expert declarations and witness preparation",
      "Settlement and coexistence agreement negotiation",
    ],
    deliverables: [
      "Notice of opposition or petition to cancel",
      "Discovery strategy and evidence package",
      "Trial brief with supporting exhibits",
      "TTAB correspondence management",
    ],
    timeline:
      "Notice of opposition filed before publication deadline; proceedings typically 18\u201324 months to final decision.",
    seoKeywords:
      "trademark opposition TTAB, trademark cancellation proceedings, oppose trademark registration, TTAB filing",
  },
};

// Map URL slugs to service IDs
const slugToServiceId: Record<string, string> = {
  search: "trademark-comprehensive-search",
  filing: "trademark-registration",
  "office-action": "trademark-office-action",
  renewal: "trademark-renewal",
  watch: "trademark-watch",
  opposition: "trademark-opposition",
};

export default function TrademarkDetailPage() {
  const { pathname } = useLocation();
  const slug = pathname.split("/").pop() ?? "";
  const serviceId = slugToServiceId[slug];
  const service = trademarkServices.find((s) => s.id === serviceId);
  const extra = serviceContent[slug];
  const relatedServices = trademarkServices
    .filter((s) => s.id !== serviceId)
    .slice(0, 3);

  if (!service || !extra) {
    return (
      <Layout title="Service Not Found">
        <div className="min-h-96 flex flex-col items-center justify-center gap-4">
          <h2 className="font-display text-2xl text-foreground">
            Service not found
          </h2>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </Layout>
    );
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
        addressRegion: "Uttar Pradesh",
      },
    },
    serviceType: "Trademark Services",
    areaServed: "Worldwide",
    keywords: extra.seoKeywords,
    url: `https://patseanip.com${pathname}`,
  };

  return (
    <Layout
      title={`${service.title} | PatseanIP Trademark Services`}
      description={service.fullDescription}
    >
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero / Breadcrumb */}
      <section className="bg-card border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
            data-ocid="trademark.breadcrumb"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="opacity-40">/</span>
            <span>Trademark Services</span>
            <span className="opacity-40">/</span>
            <span className="text-foreground">{service.title}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Trademark Service
            </Badge>
            <h1 className="text-hero text-foreground mb-4">{service.title}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              {service.description}
            </p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-display font-bold text-primary">
                {Number.parseInt(service.count).toLocaleString()}+
              </span>
              <span className="text-lg text-muted-foreground">
                {service.countLabel}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview + Benefits */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-section-title text-foreground mb-4">
                Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {service.fullDescription}
              </p>

              <h3 className="font-display font-semibold text-foreground mb-3">
                Why It Matters
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
                {extra.why}
              </p>

              <h3 className="font-display font-semibold text-foreground mb-4">
                Our Process
              </h3>
              <ol className="space-y-3">
                {service.process.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground text-sm leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="bg-card-elevated rounded-2xl p-8">
                <h3 className="font-display font-semibold text-foreground text-lg mb-5">
                  Key Benefits
                </h3>
                <ul className="space-y-4 mb-8">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/15 mb-8">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                      Timeline
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {extra.timeline}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href={CONSULTATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    data-ocid="trademark.book_consultation.button"
                  >
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                      Book a Free Consultation{" "}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                  <Link to="/contact" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-border hover:border-primary hover:text-primary"
                      data-ocid="trademark.contact_us.button"
                    >
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What PatseanIP Delivers */}
      <section className="bg-muted/30 py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <h2 className="text-section-title text-foreground mb-3">
              What PatseanIP Delivers
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Every engagement includes thorough documentation and actionable
              outputs designed to protect your brand assets.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {extra.whatWeDeliver.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-card rounded-xl p-5 border border-border/60 hover:border-primary/40 transition-colors"
              >
                <Shield className="h-5 w-5 text-primary mb-3" />
                <p className="text-foreground text-sm leading-relaxed">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables + Trust */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-section-title text-foreground mb-6">
                Deliverables
              </h2>
              <ul className="space-y-5">
                {extra.deliverables.map((item, i) => (
                  <li key={item} className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4 text-primary" />
                    </span>
                    <div>
                      <p className="text-foreground font-medium text-sm">
                        Deliverable {i + 1}
                      </p>
                      <p className="text-muted-foreground text-sm mt-0.5">
                        {item}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-card rounded-2xl p-8 border border-border/60"
            >
              <h3 className="font-display font-semibold text-foreground text-lg mb-6">
                Why PatseanIP?
              </h3>
              {(
                [
                  {
                    icon: Star,
                    label: "Founded 2019",
                    desc: "Trusted by Fortune 500 companies, litigation powerhouses, and solo inventors across the globe.",
                  },
                  {
                    icon: Shield,
                    label: "5,000+ Trademark Matters",
                    desc: "Comprehensive trademark services from clearance through enforcement, delivered with surgical precision.",
                  },
                  {
                    icon: CheckCircle,
                    label: "BIZZ Award Winner",
                    desc: "Recognized for outstanding quality, professionalism, and unwavering commitment to client success.",
                  },
                ] as const
              ).map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 mb-5 last:mb-0"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {label}
                    </p>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
              <div className="mt-8 pt-6 border-t border-border/50">
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="trademark.hero_consultation.button"
                >
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                    Schedule Your Free Consultation{" "}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Trademark Services */}
      <section className="bg-muted/30 py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-section-title text-foreground mb-2">
              Related Trademark Services
            </h2>
            <p className="text-muted-foreground">
              Explore our full suite of trademark protection services.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedServices.map((rel, i) => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`trademark.related.item.${i + 1}`}
              >
                <Link
                  to={rel.slug as "/"}
                  className="block bg-card rounded-xl p-6 border border-border/60 hover:border-primary/50 hover:shadow-lg transition-all group"
                >
                  <div className="text-3xl mb-3">{rel.icon}</div>
                  <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs">
                    Trademark
                  </Badge>
                  <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {rel.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary text-sm font-medium">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              data-ocid="trademark.back_home.link"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
            <Link to="/contact" data-ocid="trademark.contact.link">
              <Button
                variant="outline"
                className="border-border hover:border-primary hover:text-primary"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
