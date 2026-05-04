import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

export default function PaymentPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current || !containerRef.current) return;
    initialized.current = true;

    // Inject PayPal SDK
    const sdkScript = document.createElement("script");
    sdkScript.src =
      "https://www.paypal.com/sdk/js?client-id=AY4tfh41Sr9ncm6EpsXDZ_eTrSVftTV5GiUGfvosBKD9xFfEq1yNrygisoat4gjC4KdEBKoUiY5AuN3t&currency=USD";
    sdkScript.async = true;
    sdkScript.onload = () => {
      // Initialize PayPal buttons after SDK loads
      type PayPalWindow = Window & {
        paypal?: {
          Buttons: (opts: {
            createOrder: (
              data: unknown,
              actions: {
                order: {
                  create: (o: {
                    purchase_units: { amount: { value: string } }[];
                  }) => Promise<string>;
                };
              },
            ) => Promise<string>;
            onApprove: (
              data: unknown,
              actions: {
                order: {
                  capture: () => Promise<{
                    payer: { name: { given_name: string } };
                  }>;
                };
              },
            ) => Promise<void>;
            onError: (err: unknown) => void;
          }) => { render: (selector: string) => void };
        };
      };
      const win = window as PayPalWindow;
      if (win.paypal) {
        win.paypal
          .Buttons({
            createOrder: (_data, actions) => {
              const select = document.getElementById(
                "paypal-amount",
              ) as HTMLSelectElement | null;
              const amount = select ? select.value : "50";
              return actions.order.create({
                purchase_units: [{ amount: { value: amount } }],
              });
            },
            onApprove: (_data, actions) => {
              return actions.order.capture().then((details) => {
                alert(
                  `Payment successful! Thank you ${details.payer.name.given_name}`,
                );
                window.location.href = "/thank-you";
              });
            },
            onError: (err) => {
              alert("Payment failed. Please try again.");
              console.log(err);
            },
          })
          .render("#paypal-button-container");
      }
    };
    document.head.appendChild(sdkScript);

    return () => {
      if (sdkScript.parentNode) sdkScript.parentNode.removeChild(sdkScript);
    };
  }, []);

  return (
    <Layout
      title="Payment"
      description="Securely pay for PatseanIP patent and trademark research services via PayPal."
    >
      <section className="bg-card border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-wider">
              Secure Payment
            </Badge>
            <h1 className="text-hero text-foreground mb-4">Pay for Services</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              Secure, fast, and reliable payment for PatseanIP research services
              via PayPal.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto">
            <div
              ref={containerRef}
              data-ocid="payment.panel"
              className="bg-card-elevated rounded-2xl p-8 text-center"
            >
              <h2 className="font-display font-bold text-2xl text-foreground mb-2">
                Pay for Service
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Select your service and pay securely
              </p>
              <select
                id="paypal-amount"
                defaultValue="50"
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-primary/50"
                data-ocid="payment.service.select"
              >
                <option value="50">Patent Consultation — $50</option>
                <option value="100">Patent Filing Support — $100</option>
                <option value="150">Invalidation Search — $150</option>
              </select>
              <div id="paypal-button-container" />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
