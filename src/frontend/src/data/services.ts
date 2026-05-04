import type { AwardItem, Service, TeamMember, Testimonial } from "../types";

export const patentServices: Service[] = [
  {
    id: "patent-invalidation",
    title: "Patent Invalidation Search",
    slug: "/services/patent-invalidation",
    category: "patent",
    count: "10000",
    countLabel: "Completed",
    icon: "🔍",
    description:
      "Comprehensive prior art searches to challenge patent validity in IPR, litigation, and licensing disputes.",
    fullDescription:
      "Our Patent Invalidation Search service provides exhaustive prior art research to identify documents that anticipate or render obvious a patent under challenge. Trusted by litigation powerhouses and Fortune 500 legal teams, our reports are litigation-ready and meticulously documented.",
    benefits: [
      "Identifies prior art across global patent and non-patent literature",
      "Supports PTAB petitions, IPR filings, and court proceedings",
      "Reduces litigation risk and licensing costs",
      "Detailed claim-by-claim mapping",
    ],
    process: [
      "Claim analysis and search strategy development",
      "Multi-database exhaustive prior art search",
      "Evidence synthesis and ranking",
      "Litigation-ready report delivery",
    ],
  },
  {
    id: "freedom-to-operate",
    title: "Freedom to Operate Search",
    slug: "/services/freedom-to-operate",
    category: "patent",
    count: "10000",
    countLabel: "Completed",
    icon: "✅",
    description:
      "Thorough FTO analysis to identify potential infringement risks before product launch or market entry.",
    fullDescription:
      "Our Freedom to Operate (FTO) Search identifies in-force patents that could potentially block your product launch or commercial activity. We analyze claims of relevant patents against your specific product or process to provide a clear risk picture.",
    benefits: [
      "Identifies blocking patents in target markets",
      "Supports product launch go/no-go decisions",
      "Guides design-around strategies",
      "Covers all major patent jurisdictions",
    ],
    process: [
      "Product/process feature mapping",
      "Active patent identification across jurisdictions",
      "Claim-by-claim infringement analysis",
      "Risk-ranked FTO opinion report",
    ],
  },
  {
    id: "patent-infringement",
    title: "Patent Infringement Analysis & EoU Charting",
    slug: "/services/patent-infringement",
    category: "patent",
    count: "15000",
    countLabel: "Completed",
    icon: "📊",
    description:
      "Detailed element-by-element claim charts establishing infringement or non-infringement positions.",
    fullDescription:
      "Our Patent Infringement Analysis and Evidence of Use (EoU) Charting service provides meticulous claim-by-claim analysis with detailed evidence mapping. Essential for licensing campaigns, litigation support, and patent monetization programs.",
    benefits: [
      "Element-by-element claim mapping",
      "Supports licensing and enforcement actions",
      "Strengthens litigation positions",
      "Covers literal and doctrine-of-equivalents analysis",
    ],
    process: [
      "Patent claim interpretation",
      "Product/service reverse engineering research",
      "Evidence collection and documentation",
      "Comprehensive EoU chart preparation",
    ],
  },
  {
    id: "patentability-search",
    title: "Patentability Search",
    slug: "/services/patentability-search",
    category: "patent",
    count: "5000",
    countLabel: "Completed",
    icon: "💡",
    description:
      "Prior art searches to assess novelty and non-obviousness before filing patent applications.",
    fullDescription:
      "Our Patentability Search evaluates the novelty and non-obviousness of your invention against the global prior art landscape. We combine manual classification searching with keyword and assignee searches across premium databases to give you a comprehensive patentability assessment.",
    benefits: [
      "Assesses invention novelty before filing",
      "Identifies relevant prior art landscape",
      "Guides claim drafting strategy",
      "Reduces prosecution risk and office actions",
    ],
    process: [
      "Invention disclosure analysis",
      "IPC/CPC classification mapping",
      "Global prior art database searches",
      "Patentability opinion report",
    ],
  },
  {
    id: "patent-drafting",
    title: "Provisional & Non-Provisional Patent Drafting",
    slug: "/services/patent-drafting",
    category: "patent",
    count: "3000",
    countLabel: "Completed",
    icon: "✍️",
    description:
      "Expert patent application drafting with broad, defensible claim sets for maximum protection.",
    fullDescription:
      "Our patent drafting service prepares high-quality provisional and non-provisional applications with strategically crafted claims designed for maximum protection. Our team holds engineering and IP law degrees to ensure technical accuracy and legal rigor.",
    benefits: [
      "Broad independent claim strategy",
      "Technical illustrations and diagrams",
      "Prosecution-optimized specification",
      "US, Indian, PCT, and global formats",
    ],
    process: [
      "Inventor consultation and disclosure review",
      "Prior art review integration",
      "Specification and claim drafting",
      "Illustration preparation and final filing",
    ],
  },
  {
    id: "patent-filing",
    title: "Patent Filing Globally",
    slug: "/services/patent-filing",
    category: "patent",
    count: "2000",
    countLabel: "Completed",
    icon: "🌐",
    description:
      "End-to-end patent filing services across USPTO, EPO, Indian Patent Office, and 150+ countries.",
    fullDescription:
      "We manage the complete patent filing process from application preparation through prosecution in major patent offices worldwide. Our team handles PCT filings, national phase entries, and direct filings to secure your IP globally.",
    benefits: [
      "Coverage in 150+ patent jurisdictions",
      "PCT international application management",
      "National phase entry coordination",
      "Prosecution and office action response",
    ],
    process: [
      "Jurisdiction strategy consultation",
      "Application preparation and localization",
      "Filing and docketing management",
      "Ongoing prosecution support",
    ],
  },
  {
    id: "trademark-search",
    title: "Trademark Search",
    slug: "/services/trademark-search",
    category: "trademark",
    count: "5000",
    countLabel: "Completed",
    icon: "™️",
    description:
      "Comprehensive trademark clearance searches across federal, state, and common law sources.",
    fullDescription:
      "Our Trademark Search service provides exhaustive clearance analysis across USPTO, EUIPO, WIPO, national trademark offices, and common law sources to assess the availability of your mark before filing.",
    benefits: [
      "Federal and state trademark database searches",
      "Common law and domain name analysis",
      "International trademark clearance",
      "Risk-assessed availability opinion",
    ],
    process: [
      "Mark and goods/services classification",
      "Multi-database comprehensive search",
      "Confusingly similar mark analysis",
      "Clearance opinion report",
    ],
  },
  {
    id: "trademark-filing",
    title: "Trademark Filing",
    slug: "/services/trademark-filing",
    category: "trademark",
    count: "2000",
    countLabel: "Completed",
    icon: "📝",
    description:
      "Expert trademark application preparation and filing at USPTO, IP India, EUIPO, and WIPO.",
    fullDescription:
      "We manage complete trademark registration from application preparation through registration, covering major global trademark offices. Our team ensures proper goods/services classification, specimen preparation, and timely prosecution.",
    benefits: [
      "Proper Nice Classification analysis",
      "USPTO, India, EU, and WIPO filings",
      "Madrid Protocol international filings",
      "Office action response included",
    ],
    process: [
      "Mark assessment and clearance",
      "Goods/services classification",
      "Application preparation and filing",
      "Prosecution through registration",
    ],
  },
  {
    id: "office-action-responses",
    title: "Office Action Responses",
    slug: "/services/office-action-responses",
    category: "patent",
    count: "3000",
    countLabel: "Completed",
    icon: "📬",
    description:
      "Strategic responses to USPTO and international patent office actions to advance prosecution.",
    fullDescription:
      "Our expert team prepares comprehensive responses to office actions from the USPTO, IPO, EPO, and other patent offices. We combine technical understanding with prosecution strategy to overcome rejections and advance applications to grant.",
    benefits: [
      "Claim amendment strategy development",
      "Examiner interview preparation",
      "Prior art distinction arguments",
      "High allowance rate track record",
    ],
    process: [
      "Office action analysis and strategy",
      "Claim amendment drafting",
      "Argument preparation",
      "Filing and follow-up",
    ],
  },
];

export const trademarkServices: Service[] = [
  {
    id: "trademark-comprehensive-search",
    title: "Trademark Comprehensive Search",
    slug: "/trademark/search",
    category: "trademark",
    count: "5000",
    countLabel: "Completed",
    icon: "🔍",
    description:
      "Full clearance search including federal, state, common law, and international databases.",
    fullDescription:
      "Comprehensive trademark clearance covering all relevant databases to minimize filing risk.",
    benefits: [
      "Federal and state records",
      "Common law sources",
      "International databases",
      "Risk analysis",
    ],
    process: [
      "Classification analysis",
      "Database search",
      "Conflict analysis",
      "Opinion report",
    ],
  },
  {
    id: "trademark-registration",
    title: "Trademark Registration",
    slug: "/trademark/filing",
    category: "trademark",
    count: "2000",
    countLabel: "Completed",
    icon: "📝",
    description:
      "Full-service trademark registration at USPTO, IP India, EUIPO, and WIPO.",
    fullDescription:
      "End-to-end trademark filing and prosecution through registration in major global offices.",
    benefits: [
      "Global office coverage",
      "Expert prosecution",
      "Madrid Protocol",
      "Status monitoring",
    ],
    process: ["Clearance", "Application filing", "Prosecution", "Registration"],
  },
  {
    id: "trademark-office-action",
    title: "Trademark Office Action Response",
    slug: "/trademark/office-action",
    category: "trademark",
    count: "3000",
    countLabel: "Completed",
    icon: "📬",
    description:
      "Expert responses to trademark office actions to overcome refusals and advance to registration.",
    fullDescription:
      "Strategic office action responses with strong legal arguments to achieve trademark registration.",
    benefits: [
      "Likelihood of confusion arguments",
      "Descriptiveness overcoming",
      "Evidence of distinctiveness",
      "High success rate",
    ],
    process: [
      "Refusal analysis",
      "Strategy development",
      "Response drafting",
      "Filing",
    ],
  },
  {
    id: "trademark-renewal",
    title: "Trademark Renewal",
    slug: "/trademark/renewal",
    category: "trademark",
    count: "1000",
    countLabel: "Completed",
    icon: "🔄",
    description:
      "Timely trademark renewal filings to maintain your brand protection.",
    fullDescription:
      "We manage all trademark maintenance and renewal filings to keep your registrations in force.",
    benefits: [
      "Deadline monitoring",
      "Section 8 & 15 filings",
      "International renewal",
      "Portfolio management",
    ],
    process: [
      "Deadline tracking",
      "Specimen preparation",
      "Renewal filing",
      "Confirmation",
    ],
  },
  {
    id: "trademark-watch",
    title: "Trademark Watch",
    slug: "/trademark/watch",
    category: "trademark",
    count: "500",
    countLabel: "Active",
    icon: "👁️",
    description:
      "Continuous monitoring for potentially conflicting trademark applications worldwide.",
    fullDescription:
      "Ongoing trademark watch services to detect and respond to conflicting marks before they register.",
    benefits: [
      "Real-time monitoring",
      "Global coverage",
      "Early conflict detection",
      "Opposition support",
    ],
    process: [
      "Watch criteria setup",
      "Continuous monitoring",
      "Alert notification",
      "Response strategy",
    ],
  },
  {
    id: "trademark-opposition",
    title: "Trademark Opposition",
    slug: "/trademark/opposition",
    category: "trademark",
    count: "200",
    countLabel: "Completed",
    icon: "⚖️",
    description:
      "Filing and defending trademark oppositions at TTAB and international trademark offices.",
    fullDescription:
      "Expert trademark opposition and cancellation proceedings before the TTAB and global trademark offices.",
    benefits: [
      "TTAB opposition filings",
      "Cancellation proceedings",
      "Inter partes defense",
      "Settlement negotiation",
    ],
    process: [
      "Grounds analysis",
      "Evidence gathering",
      "Pleading preparation",
      "Proceedings management",
    ],
  },
];

export const defenseServices: Service[] = [
  {
    id: "informal-invalidity",
    title: "Informal Invalidity Proceeding",
    slug: "/defense/informal-invalidity",
    category: "defense",
    count: "500",
    countLabel: "Completed",
    icon: "🛡️",
    description:
      "Strategic prior art packages for pre-litigation dispute resolution and licensing negotiations.",
    fullDescription:
      "Our informal invalidity proceeding service prepares comprehensive prior art packages to challenge patent validity in pre-litigation settings, licensing negotiations, and demand letter responses without the cost of formal PTAB proceedings.",
    benefits: [
      "Cost-effective alternative to IPR",
      "Rapid turnaround",
      "Supports settlement negotiations",
      "Admissible prior art documentation",
    ],
    process: [
      "Patent analysis",
      "Prior art search",
      "Package preparation",
      "Strategic presentation",
    ],
  },
  {
    id: "inter-partes-review",
    title: "Inter-Partes Review (PTAB)",
    slug: "/defense/inter-partes-review",
    category: "defense",
    count: "200",
    countLabel: "Petitions Supported",
    icon: "⚖️",
    description:
      "Expert prior art research and analysis supporting IPR petitions at the PTAB.",
    fullDescription:
      "We provide comprehensive invalidity research and claim charting to support Inter Partes Review petitions before the USPTO Patent Trial and Appeal Board, giving petitioners the strongest possible grounds for challenge.",
    benefits: [
      "PTAB-standard prior art analysis",
      "Claim mapping for petition",
      "Institution rate optimization",
      "Expert declaration support",
    ],
    process: [
      "Claim chart preparation",
      "Prior art identification",
      "Petition support",
      "Trial preparation",
    ],
  },
  {
    id: "post-grant-review",
    title: "Post-Grant Review (PTAB)",
    slug: "/defense/post-grant-review",
    category: "defense",
    count: "100",
    countLabel: "Petitions Supported",
    icon: "📋",
    description:
      "Prior art and eligibility analysis for PGR petitions challenging recently granted patents.",
    fullDescription:
      "Post-Grant Review allows challengers to raise any ground of invalidity within 9 months of grant. We provide comprehensive research covering prior art, subject matter eligibility, written description, and enablement grounds.",
    benefits: [
      "Multiple invalidity grounds",
      "Broader scope than IPR",
      "Early challenge window",
      "Comprehensive grounds analysis",
    ],
    process: [
      "Grant date verification",
      "Multi-ground analysis",
      "Prior art research",
      "Petition preparation",
    ],
  },
  {
    id: "ex-parte-reexamination",
    title: "Ex-Parte Reexamination",
    slug: "/defense/ex-parte-reexamination",
    category: "defense",
    count: "150",
    countLabel: "Completed",
    icon: "🔄",
    description:
      "Confidential prior art submission to trigger USPTO reexamination of challenged patents.",
    fullDescription:
      "Ex Parte Reexamination allows any person to request that the USPTO reconsider the patentability of an issued patent based on prior art patents or printed publications. Our research maximizes the probability of substantial new question of patentability.",
    benefits: [
      "Anonymous filing option",
      "Lower cost than IPR",
      "Effective for claim narrowing",
      "Useful in litigation parallel",
    ],
    process: [
      "Prior art identification",
      "SNQ analysis",
      "Request preparation",
      "Filing coordination",
    ],
  },
  {
    id: "court-proceedings",
    title: "Court Proceedings",
    slug: "/defense/court-proceedings",
    category: "defense",
    count: "300",
    countLabel: "Cases Supported",
    icon: "🏛️",
    description:
      "Litigation-grade prior art research and expert analysis for federal court patent defense.",
    fullDescription:
      "We provide comprehensive research support for patent defendants in federal district court proceedings, including invalidity contentions, claim construction support, and expert witness preparation. Our reports have contributed to dismissed cases and favorable settlements.",
    benefits: [
      "Invalidity contention support",
      "Claim construction analysis",
      "Expert witness preparation",
      "Trial-ready documentation",
    ],
    process: [
      "Case strategy analysis",
      "Prior art investigation",
      "Contention preparation",
      "Expert support",
    ],
  },
  {
    id: "motion-to-dismiss",
    title: "Motion to Dismiss",
    slug: "/defense/motion-to-dismiss",
    category: "defense",
    count: "100",
    countLabel: "Cases Supported",
    icon: "📄",
    description:
      "Section 101 subject matter eligibility and invalidity analysis supporting Rule 12(b)(6) motions.",
    fullDescription:
      "We provide technical and legal analysis supporting motions to dismiss based on patent ineligibility under Section 101 (Alice/Mayo), indefiniteness, and other threshold invalidity grounds. Our analysis has supported successful early-stage dismissals.",
    benefits: [
      "Alice/Mayo eligibility analysis",
      "Abstract idea identification",
      "Technical character analysis",
      "Early case termination support",
    ],
    process: [
      "Patent eligibility assessment",
      "Abstract idea mapping",
      "Technical analysis",
      "Brief support",
    ],
  },
];

export const allServices: Service[] = [
  ...patentServices,
  ...trademarkServices,
  ...defenseServices,
];

export const teamMembers: TeamMember[] = [
  {
    id: "kunal-gupta",
    name: "Kunal Gupta",
    role: "Founder & CEO",
    image: "/assets/images/kunal-gupta.png",
    linkedin:
      "https://www.linkedin.com/in/kunal-gupta-727309104/?skipRedirect=true",
    bio: "Mr. Gupta is on a mission to help Innovators, inventors, Founders, Startups and Corporates protect and safeguard their IPR. With 10+ years of experience in delivering Intellectual Property Research across multiple technical domains, he closely works with Legal Heads of corporates, chartered accountants and founders of various industries. A seasoned researcher, inventor and product designer with over 100+ patents written and 1000+ patent search & analytics projects completed. He holds a B.Tech in Electronics & Communication Engineering and a Master in Intellectual Property.",
    expertise: [
      "Patentability Search",
      "Freedom to Operate Search",
      "Validity/Invalidity Search",
      "Patent Prosecution",
      "Patent Drafting",
      "Patent Filing (Indian & International)",
      "Trademark Search & Filing",
      "Technology Landscape Studies",
      "IP Valuation",
    ],
  },
  {
    id: "shikha-gupta",
    name: "Shikha Gupta",
    role: "Managing IP Team",
    image: "/assets/images/shikha-gupta.png",
    bio: "Shikha brings 5+ years of experience in delivering Intellectual Property Research across multiple technical domains. She holds an M.Sc and a Master in Intellectual Property. A seasoned researcher, inventor and product designer based in India with deep expertise in patent research and drafting.",
    expertise: [
      "Patentability Search",
      "FTO Search",
      "Validity/Invalidity Search",
      "Patent Prosecution",
      "Patent Drafting",
      "Provisional & Non-Provisional Applications",
    ],
  },
  {
    id: "simon-john",
    name: "Simon John",
    role: "Patent Expert",
    image: "/assets/images/placeholder.svg",
    bio: "Mr. John brings 5+ years of experience in delivering Intellectual Property Research across multiple technical domains. He holds a B.Pharma and a Master in Intellectual Property. A seasoned researcher with over 50+ patents written and 500+ patent search & analytics projects completed.",
    expertise: [
      "Patentability Search",
      "FTO Search",
      "Infringement Analysis",
      "State of the Art Search",
      "Patent Drafting",
      "Technology Landscape Studies",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "ryan-taylor",
    name: "Ryan Taylor",
    company: "Hogg Outfitters, LLC",
    role: "Director",
    quote:
      "We have used Kunal for a few patent invalidation projects and he has always delivered a very thorough and useful product. His professionalism and attentiveness set him apart from other firms. We plan to continue working with him.",
    rating: 5,
  },
  {
    id: "laura-smith",
    name: "Laura Smith",
    company: "BrainLinx",
    role: "CEO",
    quote:
      "One of the most amazing IP experts with excellent solutions for protecting brand assets.",
    rating: 5,
  },
  {
    id: "scott-anderson",
    name: "Scott Anderson",
    company: "Independent",
    role: "Inventor",
    quote:
      "Kunal was very engaged from the beginning and guided me through the entire patent infringement defense process. Highly recommended.",
    rating: 5,
  },
  {
    id: "samuel-imgrueth",
    name: "Samuel Imgrueth",
    company: "Independent",
    role: "Patent Owner",
    quote:
      "Our patent infringement lawsuit was dismissed, and PatseanIP's invalidation search report played a crucial role. Highly recommended for anyone facing infringement issues.",
    rating: 5,
  },
];

export const awards: AwardItem[] = [
  {
    id: "bizz-award-2023",
    title: "BIZZ Award 2023",
    year: "2023",
    organization: "World Confederation of Businesses (WORLDCOB)",
    description:
      "Recognized for outstanding business excellence, innovation, and professional services in the intellectual property research sector globally.",
  },
  {
    id: "bizz-award-2022",
    title: "BIZZ Award 2022",
    year: "2022",
    organization: "World Confederation of Businesses (WORLDCOB)",
    description:
      "Awarded for exceptional standards of quality, customer service, and innovation in patent and trademark research services.",
  },
  {
    id: "ip-excellence",
    title: "IP Excellence Award",
    year: "2021",
    organization: "Intellectual Property Forum",
    description:
      "Honored for outstanding contribution to IP research quality and serving solo inventors, startups, and Fortune 500 companies with equal dedication.",
  },
];

export const stats = [
  { value: "10000", label: "Patent Searches", suffix: "+" },
  { value: "15000", label: "EoU Charts", suffix: "+" },
  { value: "2000", label: "Patent Filings", suffix: "+" },
  { value: "5000", label: "Trademark Searches", suffix: "+" },
];

export const techDomains = [
  "Automotive Engineering",
  "Cellular Networks",
  "Clean Energy",
  "Construction Equipment",
  "Designs",
  "Diabetes Management",
  "Electrical Connectors",
  "FinTech & Business Methods",
  "Gas Turbines",
  "Medical Diagnostics",
  "Packaging & Containers",
  "Petroleum Exploration",
  "Power Systems",
  "Power Tools",
  "Prosthetics",
  "Robotics",
  "Semiconductors",
  "Social Media",
  "Spinal Implants",
  "Surgical Techniques",
  "Welding Equipment",
];
