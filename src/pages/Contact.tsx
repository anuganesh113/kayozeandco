import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary py-12 lg:py-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">Get In Touch</p>
          <h1 className="font-heading text-3xl lg:text-4xl text-primary-foreground">Contact Us</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="font-heading text-2xl mb-6">We'd Love to Hear From You</h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              Have a question about sizing, orders, or our collections? Our dedicated team is here to help you find the perfect suit.
            </p>
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Phone", value: "+977 9800000000" },
                { icon: Mail, label: "Email", value: "support@kayoze.com" },
                { icon: MapPin, label: "Address", value: "Kathmandu, Nepal" },
                { icon: MessageCircle, label: "WhatsApp", value: "+977 9800000000" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-body mb-1">{label}</p>
                    <p className="text-sm font-body">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-cream-dark border border-border rounded p-6 lg:p-8">
            <h3 className="font-heading text-lg mb-6">Send Us a Message</h3>
            <div className="space-y-4">
              {[
                { key: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                { key: "phone", label: "Phone", type: "tel", placeholder: "+977 98XXXXXXXX" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2 font-body">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full border border-border px-4 py-2.5 text-sm font-body rounded focus:outline-none focus:border-gold bg-background transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2 font-body">Message</label>
                <textarea
                  rows={5}
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-border px-4 py-2.5 text-sm font-body rounded focus:outline-none focus:border-gold bg-background transition-colors resize-none"
                />
              </div>
              <button className="w-full bg-gold text-foreground py-3 text-sm font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors font-body">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
