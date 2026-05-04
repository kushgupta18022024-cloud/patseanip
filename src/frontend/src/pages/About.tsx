import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { teamMembers, techDomains } from "@/data/services";
import { Link } from "@tanstack/react-router";
import { Cpu, Database, ExternalLink, Search, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const DOMAIN_ICONS: Record<string, string> = {
  "Automotive Engineering": "🚗",
  "Cellular Networks": "📡",
  "Clean Energy": "⚡",
  "Construction Equipment": "🏗️",
  Designs: "🎨",
  "Diabetes Management": "🩺",
  "Electrical Connectors": "🔌",
  "FinTech & Business Methods": "💳",
  "Gas Turbines": "🔥",
  "Medical Diagnostics": "🔬",
  "Packaging & Containers": "📦",
  "Petroleum Exploration": "🛢️",
  "Power Systems": "⚡",
  "Power Tools": "🔧",
  Prosthetics: "🦾",
  Robotics: "🤖",
  Semiconductors: "💻",
  "Social Media": "📱",
  "Spinal Implants": "🦴",
  "Surgical Techniques": "🏥",
  "Welding Equipment": "⚙️",
};

const databases = [
  "IEEE Xplore",
  "Google Scholar",
  "PubMed",
  "USPTO EAST",
  "Thomson Innovation",
  "Orbit Intelligence",
  "Google Patents",
  "Lens.org",
  "LexisNexis TotalPatent One",
  "Espacenet",
  "WIPO Patentscope",
  "Derwent Innovation",
];

const methodologies = [
  {
    icon: Search,
    title: "Manual Classification",
    desc: "USPC and CPC classification-based searching for comprehensive coverage",
  },
  {
    icon: Database,
    title: "Keyword Searching",
    desc: "Advanced Boolean keyword strategies tuned to invention concepts",
  },
  {
    icon: Users,
    title: "Assignee Searching",
    desc: "Targeted searches by companies and inventors in the technology space",
  },
  {
    icon: Cpu,
    title: "Boolean Logic",
    desc: "Complex multi-parameter queries combining technical and legal criteria",
  },
];

type Tab = "introduction" | "expertise" | "domains" | "team";

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<Tab>("introduction");

  const tabs: { id: Tab; label: string }[] = [
    { id: "introduction", label: "Introduction" },
    { id: "expertise", label: "Expertise" },
    { id: "domains", label: "Technology Domains" },
    { id: "team", label: "Team" },
  ];

  return (
    <Layout
      title="About PatseanIP"
      description="PatseanIP — founded in 2019 by Kunal Gupta. Boutique IP research firm trusted by Fortune 500 companies, litigation powerhouses, and solo inventors globally."
    >
      {/* JSON-LD Organization Schema */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "PatseanIP",
            foundingDate: "2019",
            description:
              "Boutique IP research firm specializing in patent and trademark services",
            founder: { "@type": "Person", name: "Kunal Gupta" },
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
              About PatseanIP
            </Badge>
            <h1 className="text-hero text-foreground mb-4">
              Protecting Innovation{" "}
              <span className="text-accent-gold">Since 2019</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Boutique IP research firm trusted by prosecution-focused firms,
              litigation powerhouses, Fortune 500 companies, and solo
              practitioners worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex overflow-x-auto"
            role="tablist"
            aria-label="About sections"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                data-ocid={`about.tab.${tab.id}`}
                className={`shrink-0 px-6 py-4 font-display font-medium text-sm transition-smooth border-b-2 ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Tab Content */}
      <div className="min-h-screen">
        {/* Introduction Tab */}
        {activeTab === "introduction" && (
          <motion.section
            key="introduction"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-background py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-5 gap-12">
                <div className="lg:col-span-3 space-y-6">
                  <h2 className="text-section-title text-foreground">
                    Our <span className="text-accent-gold">Story</span>
                  </h2>
                  <div className="space-y-5 text-muted-foreground leading-relaxed">
                    <p className="text-base">
                      PatseanIP is a research and consulting firm specializing
                      in providing high-quality research to inventors,
                      scientists, entrepreneurs, research scholars, law firms,
                      and high-tech companies worldwide.
                    </p>
                    <p className="text-base">
                      Founded in 2019 by former patent specialist{" "}
                      <span className="text-foreground font-semibold">
                        Mr. Kunal Gupta
                      </span>
                      , PatseanIP is a boutique research firm with one of the
                      best reputations in the industry. We are a trusted partner
                      to prosecution-focused firms, litigation powerhouses,
                      Fortune 500 companies, and solo practitioners across the
                      globe.
                    </p>
                    <p className="text-base">
                      PatseanIP offers expert patentability, invalidity,
                      freedom-to-operate, and landscape searches tailored to our
                      clients&apos; needs and budgets. Our experience, combined
                      with our attention to detail and commitment to
                      accessibility, has fueled sustained growth and repeat
                      referrals.
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-2 space-y-4">
                  {[
                    {
                      label: "Founded",
                      value: "2019",
                      desc: "By Mr. Kunal Gupta",
                    },
                    {
                      label: "Clients",
                      value: "500+",
                      desc: "Global law firms and corporations",
                    },
                    {
                      label: "Projects",
                      value: "38,500+",
                      desc: "Completed IP research projects",
                    },
                    {
                      label: "Countries",
                      value: "50+",
                      desc: "Patent jurisdictions covered",
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-card-elevated rounded-xl p-5"
                    >
                      <div className="text-2xl font-display font-bold text-accent-gold">
                        {stat.value}
                      </div>
                      <div className="font-semibold text-foreground text-sm">
                        {stat.label}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stat.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner logos section */}
              <div className="mt-16 border-t border-border pt-12">
                <h3 className="font-display font-semibold text-foreground mb-6 text-center">
                  Trusted By
                </h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {[
                    "Fortune 500 Companies",
                    "Litigation Law Firms",
                    "IP Prosecution Firms",
                    "Solo Inventors",
                    "Research Universities",
                    "Startups & VCs",
                  ].map((partner) => (
                    <Badge
                      key={partner}
                      variant="outline"
                      className="border-border text-muted-foreground py-2 px-4 text-sm"
                    >
                      {partner}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Expertise Tab */}
        {activeTab === "expertise" && (
          <motion.section
            key="expertise"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-background py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-section-title text-foreground mb-4">
                Research <span className="text-accent-gold">Methodology</span>
              </h2>
              <p className="text-muted-foreground mb-12 max-w-2xl">
                Patent research is both an art and a science, requiring
                continuous judgment by the researcher. The PatseanIP team is
                rigorously trained and uses a combination of proven
                methodologies.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {methodologies.map((method, i) => (
                  <motion.div
                    key={method.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="bg-card-elevated rounded-xl p-6"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <method.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground mb-2 text-sm">
                      {method.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {method.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="bg-muted/30 rounded-2xl p-8 border border-border">
                <h3 className="font-display font-bold text-foreground text-xl mb-2">
                  Databases &amp; Tools
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  We leverage the world&apos;s most comprehensive patent and
                  non-patent literature databases to ensure exhaustive prior art
                  searches.
                </p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {databases.map((db) => (
                    <div
                      key={db}
                      className="bg-card-elevated rounded-lg px-4 py-3 text-sm font-medium text-foreground/80 border border-border/50 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {db}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Technology Domains Tab */}
        {activeTab === "domains" && (
          <motion.section
            key="domains"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-background py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-section-title text-foreground mb-4">
                Technology <span className="text-accent-gold">Domains</span>
              </h2>
              <p className="text-muted-foreground mb-12 max-w-2xl">
                Our researchers hold engineering and science degrees across 21+
                technology domains, enabling domain-expert-level prior art
                searching.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {techDomains.map((domain, i) => (
                  <motion.div
                    key={domain}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    data-ocid={`about.domain.item.${i + 1}`}
                    className="bg-card-elevated rounded-xl p-4 flex flex-col items-center text-center gap-2 hover:border-primary/40 border border-border/50 transition-smooth cursor-default group"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-smooth">
                      {DOMAIN_ICONS[domain] ?? "🔬"}
                    </span>
                    <span className="text-xs font-medium text-foreground/80 leading-tight">
                      {domain}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Team Tab */}
        {activeTab === "team" && (
          <motion.section
            key="team"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-background py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-section-title text-foreground mb-4">
                Our <span className="text-accent-gold">Team</span>
              </h2>
              <p className="text-muted-foreground mb-12 max-w-2xl">
                Premier IP professionals with deep technical degrees and decades
                of combined experience.
              </p>
              <div className="space-y-8">
                {teamMembers.map((member, i) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="bg-card-elevated rounded-2xl p-8"
                    data-ocid={`about.team.item.${i + 1}`}
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-muted shrink-0">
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
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="font-display font-bold text-lg text-foreground">
                            {member.name}
                          </h3>
                          <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                            {member.role}
                          </Badge>
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-smooth"
                              data-ocid={`about.team.linkedin.${i + 1}`}
                            >
                              <ExternalLink className="h-3 w-3" /> LinkedIn
                            </a>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                          {member.bio}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {member.expertise.slice(0, 5).map((skill) => (
                            <Badge
                              key={skill}
                              variant="outline"
                              className="border-border text-foreground/60 text-xs"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link
                  to="/team"
                  className="text-primary hover:text-primary/80 text-sm font-medium transition-smooth underline-offset-2 hover:underline"
                  data-ocid="about.view_team.link"
                >
                  View Full Team Profiles →
                </Link>
              </div>
            </div>
          </motion.section>
        )}
      </div>
    </Layout>
  );
}
