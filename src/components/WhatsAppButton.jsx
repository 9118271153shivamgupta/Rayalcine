import { MessageCircle } from "lucide-react";
import { companyContact } from "../data/navLinks";

const WhatsAppButton = ({
  message = "Namaste Royal Cine Chairs, mujhe cinema/auditorium seating aur steel fabrication ke baare mein jaankari chahiye.",
  label = "Chat on WhatsApp",
  className = "",
}) => {
  const cleanPhone = String(companyContact.phonePrimary || "9911233912").replace(
    /\D/g,
    ""
  );
  const whatsappUrl = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className={`group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border-2 border-brand-gold bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold px-4 py-3 shadow-2xl transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand-gold ${className}`}
    >
      <span className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/35 opacity-75 animate-ping" />
        <MessageCircle size={22} className="relative z-10" />
      </span>
      <span className="hidden sm:inline text-sm tracking-wide">{label}</span>
    </a>
  );
};

export default WhatsAppButton;