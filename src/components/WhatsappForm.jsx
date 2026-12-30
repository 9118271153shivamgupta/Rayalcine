import { useState } from "react";
import { X, Send, MessageSquare } from "lucide-react";
import { companyContact } from "../data/navLinks";

const WhatsappForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    state: "",
    country: "India",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanPhone = String(companyContact.phonePrimary || "9911233912").replace(
      /\D/g,
      ""
    );

    const message = [
      "🎬 *Royal Cine Chairs — Quick Quote Inquiry*",
      "_Comfort • Durability • Modern Seating Solutions_",
      "",
      `*Name:* ${formData.name}`,
      `*Mobile No.:* ${formData.phone}`,
      `*State:* ${formData.state}`,
      `*Country:* ${formData.country}`,
      "",
      "Namaste! Mujhe Cinema / Auditorium Chairs & Steel Fabrication ke baare mein quote chahiye.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setFormData({ name: "", phone: "", state: "", country: "India" });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border-2 border-brand-gold p-6 sm:p-7 space-y-5 shadow-2xl"
        style={{
          backgroundColor: "var(--site-surface)",
          color: "var(--site-text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-brand-gold/30 pb-4">
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold flex items-center gap-2">
              <MessageSquare size={22} className="text-brand-red" />
              <span>Get a Quote</span>
            </h3>
            <p className="text-xs" style={{ color: "var(--site-muted)" }}>
              Details bharein aur seedha WhatsApp par instant quote paayein.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-brand-gold/15 transition-colors cursor-pointer"
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/50 text-sm outline-none focus:border-brand-red"
              style={{
                backgroundColor: "var(--site-bg)",
                color: "var(--site-text)",
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
              Mobile Number *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/50 text-sm outline-none focus:border-brand-red"
              style={{
                backgroundColor: "var(--site-bg)",
                color: "var(--site-text)",
              }}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
                State *
              </label>
              <input
                type="text"
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
                placeholder="e.g. Uttar Pradesh"
                className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/50 text-sm outline-none focus:border-brand-red"
                style={{
                  backgroundColor: "var(--site-bg)",
                  color: "var(--site-text)",
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
                Country *
              </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/50 text-sm outline-none focus:border-brand-red"
                style={{
                  backgroundColor: "var(--site-bg)",
                  color: "var(--site-text)",
                }}
              >
                <option value="India">India</option>
                <option value="Nepal">Nepal</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-3 px-5 rounded-lg border-b-2 border-brand-gold transition-colors cursor-pointer"
          >
            <Send size={17} />
            <span>Send on WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default WhatsappForm;