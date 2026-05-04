import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function ThankYouPage() {
  return (
    <Layout
      title="Thank You"
      description="Payment received. Thank you for choosing PatseanIP."
    >
      <section className="bg-background py-24">
        <div className="max-w-xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <h1 className="font-display font-bold text-4xl text-foreground mb-4">
              Payment Successful!
            </h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Thank you for choosing PatseanIP. Our team will reach out within
              24 hours to confirm your order and begin research.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                  data-ocid="thankyou.home.button"
                >
                  Back to Home <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:border-primary hover:text-primary"
                  data-ocid="thankyou.contact.button"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
