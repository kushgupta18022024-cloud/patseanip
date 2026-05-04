import { r as reactExports, j as jsxRuntimeExports } from "./index-C4y-22Bg.js";
import { L as Layout, m as motion } from "./proxy-Djs4afHZ.js";
import { B as Badge } from "./badge-BUG0qHIX.js";
function PaymentPage() {
  const containerRef = reactExports.useRef(null);
  const initialized = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (initialized.current || !containerRef.current) return;
    initialized.current = true;
    const sdkScript = document.createElement("script");
    sdkScript.src = "https://www.paypal.com/sdk/js?client-id=AY4tfh41Sr9ncm6EpsXDZ_eTrSVftTV5GiUGfvosBKD9xFfEq1yNrygisoat4gjC4KdEBKoUiY5AuN3t&currency=USD";
    sdkScript.async = true;
    sdkScript.onload = () => {
      const win = window;
      if (win.paypal) {
        win.paypal.Buttons({
          createOrder: (_data, actions) => {
            const select = document.getElementById(
              "paypal-amount"
            );
            const amount = select ? select.value : "50";
            return actions.order.create({
              purchase_units: [{ amount: { value: amount } }]
            });
          },
          onApprove: (_data, actions) => {
            return actions.order.capture().then((details) => {
              alert(
                `Payment successful! Thank you ${details.payer.name.given_name}`
              );
              window.location.href = "/thank-you";
            });
          },
          onError: (err) => {
            alert("Payment failed. Please try again.");
            console.log(err);
          }
        }).render("#paypal-button-container");
      }
    };
    document.head.appendChild(sdkScript);
    return () => {
      if (sdkScript.parentNode) sdkScript.parentNode.removeChild(sdkScript);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Payment",
      description: "Securely pay for PatseanIP patent and trademark research services via PayPal.",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider", children: "Secure Payment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-hero text-foreground mb-4", children: "Pay for Services" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground max-w-3xl", children: "Secure, fast, and reliable payment for PatseanIP research services via PayPal." })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-md mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: containerRef,
            "data-ocid": "payment.panel",
            className: "bg-card-elevated rounded-2xl p-8 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Pay for Service" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Select your service and pay securely" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "paypal-amount",
                  defaultValue: "50",
                  className: "w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-primary/50",
                  "data-ocid": "payment.service.select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "50", children: "Patent Consultation — $50" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "100", children: "Patent Filing Support — $100" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "150", children: "Invalidation Search — $150" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "paypal-button-container" })
            ]
          }
        ) }) }) })
      ]
    }
  );
}
export {
  PaymentPage as default
};
