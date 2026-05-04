import { j as jsxRuntimeExports, L as Link } from "./index-C4y-22Bg.js";
import { L as Layout, m as motion, B as Button } from "./proxy-Djs4afHZ.js";
import { C as CircleCheckBig } from "./circle-check-big-DK819cRO.js";
import { A as ArrowRight } from "./arrow-right-VhDzJt8T.js";
function ThankYouPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Thank You",
      description: "Payment received. Thank you for choosing PatseanIP.",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.6 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-10 w-10 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-4xl text-foreground mb-4", children: "Payment Successful!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 text-lg", children: "Thank you for choosing PatseanIP. Our team will reach out within 24 hours to confirm your order and begin research." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                  "data-ocid": "thankyou.home.button",
                  children: [
                    "Back to Home ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  className: "border-border hover:border-primary hover:text-primary",
                  "data-ocid": "thankyou.contact.button",
                  children: "Contact Us"
                }
              ) })
            ] })
          ]
        }
      ) }) })
    }
  );
}
export {
  ThankYouPage as default
};
