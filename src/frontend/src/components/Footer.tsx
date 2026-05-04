import { Link } from "@tanstack/react-router";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiWhatsapp, SiYoutube } from "react-icons/si";

const currentYear = new Date().getFullYear();
const hostname =
  typeof window !== "undefined"
    ? encodeURIComponent(window.location.hostname)
    : "";

export function Footer() {
  return (
    <footer
      className="bg-card border-t border-border mt-auto"
      data-ocid="footer.panel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img
                src="/assets/images/patseanip-logo.png"
                alt="PatseanIP"
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <span className="font-display text-lg font-bold text-primary">
                PatseanIP
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Boutique IP research firm delivering litigation-grade patent and
              trademark research with surgical precision since 2019.
            </p>
            <div className="flex items-center gap-3">
              {[
                {
                  icon: SiFacebook,
                  href: "https://www.facebook.com/profile.php?id=61578776987587",
                  label: "Facebook",
                },
                {
                  icon: SiYoutube,
                  href: "https://www.youtube.com/@patseanip",
                  label: "YouTube",
                },
                {
                  icon: SiInstagram,
                  href: "https://www.instagram.com/patseanip2019/",
                  label: "Instagram",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/company/35672094/admin/dashboard/",
                  label: "LinkedIn",
                },
                {
                  icon: SiWhatsapp,
                  href: "https://wa.me/916387620657",
                  label: "WhatsApp",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-md bg-muted/50 text-muted-foreground hover:text-primary hover:bg-muted transition-smooth"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Patent Services */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-foreground mb-4">
              Patent Services
            </h4>
            <ul className="space-y-2">
              {[
                {
                  label: "Patent Invalidation",
                  href: "/services/patent-invalidation",
                },
                {
                  label: "Freedom to Operate",
                  href: "/services/freedom-to-operate",
                },
                {
                  label: "Infringement & EoU",
                  href: "/services/patent-infringement",
                },
                {
                  label: "Patentability Search",
                  href: "/services/patentability-search",
                },
                { label: "Patent Drafting", href: "/services/patent-drafting" },
                { label: "Patent Filing", href: "/services/patent-filing" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trademark & Defense */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-foreground mb-4">
              Trademark & Defense
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Trademark Search", href: "/trademark/search" },
                { label: "Trademark Filing", href: "/trademark/filing" },
                {
                  label: "Office Action Response",
                  href: "/trademark/office-action",
                },
                {
                  label: "Inter-Partes Review",
                  href: "/defense/inter-partes-review",
                },
                {
                  label: "Post-Grant Review",
                  href: "/defense/post-grant-review",
                },
                {
                  label: "Court Proceedings",
                  href: "/defense/court-proceedings",
                },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  638/PN 12 Tridev Vihar Phase 4, Indira Nagar, Lucknow, CIMAP
                  226015, India
                </span>
              </li>
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  307 W 38th St, 16th Floor, New York, NY 10018, USA
                </span>
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="tel:+18287984230"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  +1 828 798 4230
                </a>
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="tel:+916387620657"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  +91 638 762 0657
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="mailto:kunal.gupta@patseanip.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  kunal.gupta@patseanip.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {currentYear} PatseanIP. All rights reserved. Founded 2019 by
            Kunal Gupta.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
