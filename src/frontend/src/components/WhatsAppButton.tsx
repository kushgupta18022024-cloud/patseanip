import { SiWhatsapp } from "react-icons/si";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/916387620657"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-ocid="whatsapp.button"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center rounded-full shadow-xl transition-smooth hover:scale-110"
      style={{ background: "#25D366" }}
    >
      <SiWhatsapp className="h-7 w-7 text-white" />
    </a>
  );
}
