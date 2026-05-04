import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { awards } from "@/data/services";
import { Award, ExternalLink, Shield, Star, Users } from "lucide-react";
import { motion } from "motion/react";

const CONSULTATION_URL =
  "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";

const trustStats = [
  { icon: Users, value: "500+", label: "Global Clients" },
  { icon: Award, value: "3", label: "BIZZ Awards" },
  { icon: Shield, value: "Fortune 500", label: "Trusted By" },
  { icon: Star, value: "5★", label: "Client Rating" },
];

export default function AwardsPage() {
  return (
    <Layout
      title="Awards & Recognition"
      description="PatseanIP — BIZZ Award winner and globally recognized for excellence in patent and trademark research. Trusted by Fortune 500 companies and law firms worldwide."
    >
      {/* JSON-LD Award Schema */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "PatseanIP",
            award: awards.map(
              (a) => `${a.title} — ${a.organization} (${a.year})`,
            ),
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-card border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Awards &amp; Recognition
            </Badge>
            <h1 className="text-hero text-foreground mb-4">
              Award-Winning{" "}
              <span className="text-accent-gold">IP Excellence</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Recognized globally for outstanding standards in IP research,
              client service, and business excellence since 2019.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-background py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-card-elevated rounded-xl p-6 text-center"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-2xl font-display font-bold text-accent-gold">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BIZZ Award Feature */}
      <section className="bg-muted/20 py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
                BIZZ Award — WORLDCOB
              </Badge>
              <h2 className="text-section-title text-foreground mb-4">
                World Confederation of{" "}
                <span className="text-accent-gold">Business Excellence</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The BIZZ Award, presented by the World Confederation of
                Businesses (WORLDCOB), recognizes companies that have achieved
                outstanding levels of business excellence. PatseanIP has been
                honored multiple times for our commitment to quality,
                innovation, and exceptional client service in the intellectual
                property research sector.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Recognized for outstanding IP research quality",
                  "Excellence in customer service and professionalism",
                  "Innovation in research methodologies",
                  "Sustained growth and international reach",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary mt-0.5">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="awards.book_consultation.button"
              >
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  Work With Award Winners
                </Button>
              </a>
            </motion.div>

            {/* Award poster card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex justify-center"
            >
              <div
                className="relative bg-card-elevated rounded-3xl p-1 shadow-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(var(--primary)) 0%, oklch(var(--accent)) 100%)",
                }}
              >
                <div className="bg-card rounded-[calc(1.5rem-4px)] p-10 text-center min-w-[280px]">
                  <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-6">
                    <Award className="h-12 w-12 text-primary" />
                  </div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                    World Confederation of Businesses
                  </div>
                  <div className="font-display font-black text-3xl text-accent-gold mb-1">
                    BIZZ
                  </div>
                  <div className="font-display font-bold text-xl text-foreground mb-4">
                    Award of Excellence
                  </div>
                  <div className="font-display font-bold text-lg text-primary mb-2">
                    PatseanIP
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    Patent &amp; Trademark Research Excellence
                  </div>
                  <div className="flex justify-center gap-1">
                    {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                      <Star
                        key={k}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <div className="flex gap-2 justify-center mt-4">
                    {["2021", "2022", "2023"].map((yr) => (
                      <Badge
                        key={yr}
                        className="bg-primary/10 text-primary border-primary/20 text-xs"
                      >
                        {yr}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Award Cards Grid */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title text-foreground mb-10">
            All <span className="text-accent-gold">Recognitions</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                data-ocid={`awards.item.${i + 1}`}
                className="group"
              >
                <div
                  className="bg-card-elevated rounded-xl p-6 h-full text-center border border-border/50 hover:border-primary/30 transition-smooth"
                  style={{ boxShadow: "0 0 0 0 oklch(var(--primary) / 0)" }}
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-smooth">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
                    {award.year}
                  </Badge>
                  <h3 className="font-display font-bold text-foreground text-lg mb-1">
                    {award.title}
                  </h3>
                  <p className="text-xs text-primary mb-3 font-semibold">
                    {award.organization}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Trust Signals */}
      <section className="bg-muted/30 border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-foreground text-center mb-10">
            Industry Trust &amp; Recognition
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Fortune 500 Partners",
                desc: "Trusted by global corporations for high-stakes patent research and IP strategy.",
                icon: Shield,
              },
              {
                title: "Litigation Powerhouses",
                desc: "Providing litigation-grade prior art packages to top-tier law firms in patent disputes.",
                icon: Award,
              },
              {
                title: "100+ Patents Written",
                desc: "Expert patent drafting with strategic claim sets for maximum protection and defensibility.",
                icon: Star,
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card-elevated rounded-xl p-6 flex gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="awards.cta.button"
            >
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              >
                Work With an Award-Winning Firm{" "}
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
