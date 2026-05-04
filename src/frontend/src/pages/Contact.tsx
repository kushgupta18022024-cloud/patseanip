import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, MapPin, MessageCircle, Phone, Video } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const CONSULTATION_URL =
  "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";

const SERVICE_OPTIONS = [
  "Patent Invalidation Search",
  "Freedom to Operate Search",
  "Patent Infringement Analysis & EoU Charting",
  "Patentability Search",
  "Provisional & Non-Provisional Patent Drafting",
  "Patent Filing Globally",
  "Trademark Search",
  "Trademark Filing",
  "Office Action Responses",
  "Inter-Partes Review (PTAB)",
  "Post-Grant Review (PTAB)",
  "Patent Defense / Litigation Support",
  "Other / General Inquiry",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Layout
      title="Contact Us"
      description="Contact PatseanIP for expert patent and trademark research. Offices in Lucknow, India and New York, USA. Book a consultation or send an inquiry."
    >
      {/* JSON-LD LocalBusiness Schema */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LegalService",
            name: "PatseanIP",
            description:
              "Boutique IP research firm specializing in patent and trademark services",
            url: "https://patseanip.com",
            email: "kunal.gupta@patseanip.com",
            telephone: ["+18287984230", "+916387620657"],
            openingHours: "Mo-Sa 09:00-18:00",
            address: [
              {
                "@type": "PostalAddress",
                streetAddress: "638/PN 12 Tridev Vihar Phase 4, Indira Nagar",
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
              Contact Us
            </Badge>
            <h1 className="text-hero text-foreground mb-4">
              Let&apos;s Protect Your{" "}
              <span className="text-accent-gold">Innovation</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Reach out to our expert IP research team. We respond within 24
              hours on business days.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form — 3 cols */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-card-elevated rounded-2xl p-8">
                <h2 className="font-display font-bold text-2xl text-foreground mb-2">
                  Send an Inquiry
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Tell us about your IP research needs and we&apos;ll get back
                  to you within one business day.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                    data-ocid="contact.success_state"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground text-xl mb-2">
                      Inquiry Received!
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                      Thank you for reaching out to PatseanIP. Our team will
                      review your inquiry and respond within 24 hours.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      className="mt-6 border-border hover:border-primary"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Inquiry
                    </Button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    data-ocid="contact.form"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          required
                          data-ocid="contact.name.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                          data-ocid="contact.email.input"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 or +91 phone number"
                        data-ocid="contact.phone.input"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="service">Service Interest *</Label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                        data-ocid="contact.service.select"
                        className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {SERVICE_OPTIONS.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Describe your IP research needs, timeline, and any relevant details..."
                        rows={5}
                        required
                        data-ocid="contact.message.textarea"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-6"
                      data-ocid="contact.submit.button"
                    >
                      Send Inquiry
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info — 2 cols */}
            <motion.div
              className="lg:col-span-2 space-y-5"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {/* Quick Actions */}
              <div className="space-y-3">
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button
                    type="button"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold justify-start gap-3 py-6"
                    data-ocid="contact.book_consultation.button"
                  >
                    <Video className="h-4 w-4 shrink-0" />
                    Book Online Consultation (Zoom)
                  </Button>
                </a>
                <a
                  href="https://wa.me/916387620657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-border hover:border-primary hover:text-primary justify-start gap-3 py-6"
                    data-ocid="contact.whatsapp.button"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>

              {/* India Office */}
              <div className="bg-card-elevated rounded-xl p-5">
                <div className="flex items-start gap-3 mb-3">
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      India Office (HQ)
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      638/PN 12 Tridev Vihar Phase 4, Indira Nagar, Lucknow,
                      CIMAP 226015, India
                    </div>
                  </div>
                </div>
              </div>

              {/* USA Office */}
              <div className="bg-card-elevated rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      USA Office
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      307 W 38th St, 16th Floor, New York, NY 10018, USA
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="bg-card-elevated rounded-xl p-5 space-y-4">
                <h3 className="font-display font-semibold text-foreground text-sm">
                  Contact Details
                </h3>
                {[
                  {
                    icon: Phone,
                    label: "US Phone",
                    value: "+1 828 798 4230",
                    href: "tel:+18287984230",
                    ocid: "contact.phone_us.link",
                  },
                  {
                    icon: Phone,
                    label: "IN Phone",
                    value: "+91 638 762 0657",
                    href: "tel:+916387620657",
                    ocid: "contact.phone_in.link",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "kunal.gupta@patseanip.com",
                    href: "mailto:kunal.gupta@patseanip.com",
                    ocid: "contact.email.link",
                  },
                  {
                    icon: Clock,
                    label: "Hours",
                    value: "Mon–Sat: 09:00 AM – 06:00 PM IST",
                    href: undefined,
                    ocid: undefined,
                  },
                ].map(({ icon: Icon, label, value, href, ocid }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-primary shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs text-muted-foreground">
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm text-foreground hover:text-primary transition-smooth block truncate"
                          {...(ocid ? { "data-ocid": ocid } : {})}
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-sm text-foreground">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="bg-card-elevated rounded-xl overflow-hidden border border-border/50">
                <div className="bg-muted/50 h-40 flex flex-col items-center justify-center gap-2 px-4 text-center">
                  <MapPin className="h-8 w-8 text-primary/50" />
                  <p className="text-xs text-muted-foreground">
                    638/PN 12 Tridev Vihar Phase 4, Indira Nagar, Lucknow, India
                  </p>
                  <a
                    href="https://maps.google.com/?q=Indira+Nagar+Lucknow+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                    data-ocid="contact.maps.link"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
