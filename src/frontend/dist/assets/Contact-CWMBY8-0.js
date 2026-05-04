import { j as jsxRuntimeExports, r as reactExports } from "./index-C4y-22Bg.js";
import { c as createLucideIcon, h as cn, i as createSlot, L as Layout, m as motion, B as Button, M as MapPin, P as Phone, j as Mail } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
import { C as Clock } from "./clock-BJr1gyJ8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const CONSULTATION_URL = "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";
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
  "Other / General Inquiry"
];
function ContactPage() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Contact Us",
      description: "Contact PatseanIP for expert patent and trademark research. Offices in Lucknow, India and New York, USA. Book a consultation or send an inquiry.",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "script",
          {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LegalService",
                name: "PatseanIP",
                description: "Boutique IP research firm specializing in patent and trademark services",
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
                ]
              })
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Contact Us" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-hero text-foreground mb-4", children: [
                "Let's Protect Your",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Innovation" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl leading-relaxed", children: "Reach out to our expert IP research team. We respond within 24 hours on business days." })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-5 gap-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "lg:col-span-3",
              initial: { opacity: 0, x: -24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card-elevated rounded-2xl p-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Send an Inquiry" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Tell us about your IP research needs and we'll get back to you within one business day." }),
                submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.95 },
                    animate: { opacity: 1, scale: 1 },
                    className: "text-center py-12",
                    "data-ocid": "contact.success_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-8 w-8 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-xl mb-2", children: "Inquiry Received!" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto", children: "Thank you for reaching out to PatseanIP. Our team will review your inquiry and respond within 24 hours." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          className: "mt-6 border-border hover:border-primary",
                          onClick: () => setSubmitted(false),
                          children: "Send Another Inquiry"
                        }
                      )
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "form",
                  {
                    onSubmit: handleSubmit,
                    className: "space-y-5",
                    "data-ocid": "contact.form",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", children: "Full Name *" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "name",
                              name: "name",
                              value: form.name,
                              onChange: handleChange,
                              placeholder: "Your full name",
                              required: true,
                              "data-ocid": "contact.name.input"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email Address *" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "email",
                              name: "email",
                              type: "email",
                              value: form.email,
                              onChange: handleChange,
                              placeholder: "your@email.com",
                              required: true,
                              "data-ocid": "contact.email.input"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "Phone Number" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "phone",
                            name: "phone",
                            type: "tel",
                            value: form.phone,
                            onChange: handleChange,
                            placeholder: "+1 or +91 phone number",
                            "data-ocid": "contact.phone.input"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "service", children: "Service Interest *" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "select",
                          {
                            id: "service",
                            name: "service",
                            value: form.service,
                            onChange: handleChange,
                            required: true,
                            "data-ocid": "contact.service.select",
                            className: "w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, children: "Select a service..." }),
                              SERVICE_OPTIONS.map((svc) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: svc, children: svc }, svc))
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "message", children: "Message *" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Textarea,
                          {
                            id: "message",
                            name: "message",
                            value: form.message,
                            onChange: handleChange,
                            placeholder: "Describe your IP research needs, timeline, and any relevant details...",
                            rows: 5,
                            required: true,
                            "data-ocid": "contact.message.textarea"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "submit",
                          className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-6",
                          "data-ocid": "contact.submit.button",
                          children: "Send Inquiry"
                        }
                      )
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "lg:col-span-2 space-y-5",
              initial: { opacity: 0, x: 24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6, delay: 0.15 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: CONSULTATION_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "block",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold justify-start gap-3 py-6",
                          "data-ocid": "contact.book_consultation.button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "h-4 w-4 shrink-0" }),
                            "Book Online Consultation (Zoom)"
                          ]
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://wa.me/916387620657",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "block",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          className: "w-full border-border hover:border-primary hover:text-primary justify-start gap-3 py-6",
                          "data-ocid": "contact.whatsapp.button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4 shrink-0" }),
                            "Chat on WhatsApp"
                          ]
                        }
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card-elevated rounded-xl p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm", children: "India Office (HQ)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: "638/PN 12 Tridev Vihar Phase 4, Indira Nagar, Lucknow, CIMAP 226015, India" })
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card-elevated rounded-xl p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm", children: "USA Office" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: "307 W 38th St, 16th Floor, New York, NY 10018, USA" })
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card-elevated rounded-xl p-5 space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Contact Details" }),
                  [
                    {
                      icon: Phone,
                      label: "US Phone",
                      value: "+1 828 798 4230",
                      href: "tel:+18287984230",
                      ocid: "contact.phone_us.link"
                    },
                    {
                      icon: Phone,
                      label: "IN Phone",
                      value: "+91 638 762 0657",
                      href: "tel:+916387620657",
                      ocid: "contact.phone_in.link"
                    },
                    {
                      icon: Mail,
                      label: "Email",
                      value: "kunal.gupta@patseanip.com",
                      href: "mailto:kunal.gupta@patseanip.com",
                      ocid: "contact.email.link"
                    },
                    {
                      icon: Clock,
                      label: "Hours",
                      value: "Mon–Sat: 09:00 AM – 06:00 PM IST",
                      href: void 0,
                      ocid: void 0
                    }
                  ].map(({ icon: Icon, label, value, href, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-primary shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: label }),
                      href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href,
                          className: "text-sm text-foreground hover:text-primary transition-smooth block truncate",
                          ...ocid ? { "data-ocid": ocid } : {},
                          children: value
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: value })
                    ] })
                  ] }, label))
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card-elevated rounded-xl overflow-hidden border border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 h-40 flex flex-col items-center justify-center gap-2 px-4 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-8 w-8 text-primary/50" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "638/PN 12 Tridev Vihar Phase 4, Indira Nagar, Lucknow, India" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://maps.google.com/?q=Indira+Nagar+Lucknow+India",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-xs text-primary hover:underline",
                      "data-ocid": "contact.maps.link",
                      children: "View on Google Maps →"
                    }
                  )
                ] }) })
              ]
            }
          )
        ] }) }) })
      ]
    }
  );
}
export {
  ContactPage as default
};
