import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/data/services";
import { ArrowRight, Quote, Star } from "lucide-react";
import { motion } from "motion/react";

const CONSULTATION_URL =
  "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";

const testimonialContext: Record<string, { service: string; context: string }> =
  {
    "ryan-taylor": {
      service: "Patent Invalidation Search",
      context:
        "Hogg Outfitters engaged PatseanIP for multiple patent invalidation projects over the course of their IP litigation strategy. The team provided thorough, well-documented prior art reports that were instrumental in supporting their legal position.",
    },
    "laura-smith": {
      service: "Trademark & IP Strategy",
      context:
        "BrainLinx turned to PatseanIP for comprehensive IP protection of their brand assets. From trademark searches to filing strategy, PatseanIP delivered expert guidance that gave the team confidence in their IP position.",
    },
    "scott-anderson": {
      service: "Patent Infringement Defense",
      context:
        "Scott Anderson faced a patent infringement claim and needed expert guidance through the defense process. Kunal Gupta and the PatseanIP team provided step-by-step support, from prior art searching to coordinating with legal counsel.",
    },
    "samuel-imgrueth": {
      service: "Patent Invalidation — Litigation Support",
      context:
        "Samuel Imgrueth's patent infringement lawsuit was dismissed after PatseanIP's invalidation search report identified decisive prior art. The comprehensive report provided the technical foundation that contributed directly to the case outcome.",
    },
  };

export default function TestimonialsPage() {
  return (
    <Layout
      title="Client Testimonials"
      description="Read what clients say about PatseanIP — trusted by Fortune 500 companies, litigation firms, and inventors worldwide. 5-star rated patent and trademark research."
    >
      {/* JSON-LD Review Schema */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data
        dangerouslySetInnerHTML={{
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
                  bestRating: 5,
                },
                author: {
                  "@type": "Person",
                  name: t.name,
                },
                reviewBody: t.quote,
                itemReviewed: {
                  "@type": "Organization",
                  name: "PatseanIP",
                },
              },
            })),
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
              Client Success Stories
            </Badge>
            <h1 className="text-hero text-foreground mb-4">
              Trusted by{" "}
              <span className="text-accent-gold">
                Inventors &amp; Law Firms
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Read what Fortune 500 legal teams, litigation firms, and
              independent inventors say about working with PatseanIP.
            </p>
            {/* Rating summary */}
            <div className="flex items-center gap-3 mt-6">
              <div className="flex gap-1">
                {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                  <Star key={k} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-foreground font-semibold">5.0</span>
              <span className="text-muted-foreground text-sm">
                — Based on all client reviews
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((t, i) => {
              const ctx = testimonialContext[t.id];
              return (
                <motion.article
                  key={t.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  data-ocid={`testimonials.item.${i + 1}`}
                  className="group"
                >
                  <div className="bg-card-elevated rounded-2xl p-8 h-full border border-border/50 hover:border-primary/30 transition-smooth flex flex-col gap-5">
                    {/* Service badge + stars */}
                    <div className="flex items-start justify-between gap-4">
                      {ctx && (
                        <Badge className="bg-primary/10 text-primary border-primary/20 text-xs shrink-0">
                          {ctx.service}
                        </Badge>
                      )}
                      <div className="flex gap-1 shrink-0">
                        {Array.from({ length: t.rating }, (_, j) => (
                          <Star
                            key={`star-${t.id}-${j}`}
                            className="h-3.5 w-3.5 fill-primary text-primary"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Quote icon + main quote */}
                    <div className="relative">
                      <Quote className="h-8 w-8 text-primary/20 absolute -top-1 -left-1" />
                      <blockquote className="text-foreground/80 leading-relaxed italic text-base pl-6">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                    </div>

                    {/* Context paragraph */}
                    {ctx && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {ctx.context}
                      </p>
                    )}

                    {/* Reviewer */}
                    <div className="flex items-center gap-4 pt-2 border-t border-border/50 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-display font-bold text-lg shrink-0">
                        {t.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-foreground text-sm">
                          {t.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {t.role}
                          {t.company !== "Independent" ? `, ${t.company}` : ""}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-muted/30 border-t border-border py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-2xl text-foreground mb-4">
            Join Our Growing List of Happy Clients
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            From solo inventors to Fortune 500 legal departments — PatseanIP
            delivers litigation-grade IP research with surgical precision.
          </p>
          <a href={CONSULTATION_URL} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              data-ocid="testimonials.book_consultation.button"
            >
              Schedule Your Free Consultation{" "}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
}
