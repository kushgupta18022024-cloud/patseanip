import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { teamMembers } from "@/data/services";
import { ExternalLink, Linkedin } from "lucide-react";
import { motion } from "motion/react";

const CONSULTATION_URL =
  "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";

const memberStats: Record<
  string,
  { patents: string; projects: string; experience: string }
> = {
  "kunal-gupta": { patents: "100+", projects: "1,000+", experience: "10+" },
  "shikha-gupta": { patents: "50+", projects: "500+", experience: "5+" },
  "simon-john": { patents: "50+", projects: "500+", experience: "5+" },
};

export default function TeamPage() {
  return (
    <Layout
      title="Our Team"
      description="Meet the PatseanIP team — expert IP researchers and patent specialists with decades of combined experience serving Fortune 500 companies and law firms."
    >
      {/* JSON-LD Person Schema */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data
        dangerouslySetInnerHTML={{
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
                ...(m.linkedin ? { sameAs: m.linkedin } : {}),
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
              Our Team
            </Badge>
            <h1 className="text-hero text-foreground mb-4">
              Team of <span className="text-accent-gold">IP Experts</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Premier IP professionals with engineering degrees, law
              qualifications, and deep technical expertise dedicated to
              protecting your innovations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {teamMembers.map((member, i) => {
            const stats = memberStats[member.id];
            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-card-elevated rounded-2xl overflow-hidden"
                data-ocid={`team.item.${i + 1}`}
              >
                <div className="grid md:grid-cols-4">
                  {/* Left: Photo + Key stats */}
                  <div className="bg-muted/20 border-r border-border/50 p-8 flex flex-col items-center text-center gap-4">
                    <div className="w-36 h-36 rounded-2xl overflow-hidden bg-muted border-2 border-border/50">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "/assets/images/placeholder.svg";
                        }}
                      />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl text-foreground">
                        {member.name}
                      </h2>
                      <p className="text-primary font-semibold text-sm mt-1">
                        {member.role}
                      </p>
                    </div>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ocid={`team.linkedin.${i + 1}`}
                        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-smooth border border-border/50 rounded-lg px-3 py-2 w-full justify-center"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        LinkedIn Profile
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {stats && (
                      <div className="grid grid-cols-3 gap-2 w-full mt-2">
                        <div className="bg-background/50 rounded-lg p-2 text-center">
                          <div className="text-lg font-display font-bold text-accent-gold">
                            {stats.experience}
                          </div>
                          <div className="text-xs text-muted-foreground leading-tight">
                            Yrs Exp
                          </div>
                        </div>
                        <div className="bg-background/50 rounded-lg p-2 text-center">
                          <div className="text-lg font-display font-bold text-accent-gold">
                            {stats.patents}
                          </div>
                          <div className="text-xs text-muted-foreground leading-tight">
                            Patents
                          </div>
                        </div>
                        <div className="bg-background/50 rounded-lg p-2 text-center">
                          <div className="text-lg font-display font-bold text-accent-gold">
                            {stats.projects}
                          </div>
                          <div className="text-xs text-muted-foreground leading-tight">
                            Projects
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: Bio + Expertise */}
                  <div className="md:col-span-3 p-8 space-y-6">
                    <div>
                      <h3 className="font-display font-semibold text-foreground text-lg mb-3">
                        Biography
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-display font-semibold text-foreground text-base mb-3">
                        Key Areas of Expertise
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {member.expertise.map((skill) => (
                          <div
                            key={skill}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={CONSULTATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid={`team.consult.${i + 1}`}
                    >
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                      >
                        Book Consultation with {member.name.split(" ")[0]}
                      </Button>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted/30 border-t border-border py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-2xl text-foreground mb-4">
            Ready to Work With Our Experts?
          </h2>
          <p className="text-muted-foreground mb-8">
            Schedule a consultation with our IP research team to discuss your
            patent or trademark needs.
          </p>
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="team.book_consultation.button"
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8"
            >
              Book a Free Consultation
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
}
