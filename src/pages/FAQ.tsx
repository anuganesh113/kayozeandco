import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "How do I choose my size?", a: "Use our detailed size guide available on each product page. We provide chest, waist, and length measurements for each size. If you're between sizes, we recommend sizing up for a comfortable fit." },
  { q: "Do you offer returns or exchanges?", a: "Yes, we offer hassle-free returns and exchanges within 7 days of delivery. Items must be unused, unworn, and with original tags attached. Contact our support team to initiate a return." },
  { q: "How long does delivery take?", a: "Standard delivery takes 3-5 business days within Nepal. Express delivery is available for 1-2 business day delivery in major cities. We'll send you tracking details once your order ships." },
  { q: "Are the suits ready-made?", a: "Yes, all our suits are premium ready-made with carefully engineered sizing. They're designed to provide a near-custom fit right off the rack, so you look sharp without waiting weeks for tailoring." },
  { q: "Can I order for weddings or events?", a: "Absolutely! We have a dedicated wedding and formal event collection. We recommend ordering at least 2 weeks before your event to allow time for delivery and any minor alterations." },
  { q: "What payment methods do you accept?", a: "We accept Cash on Delivery, eSewa, Khalti, Fonepay, and Credit/Debit cards. All online payments are secured with industry-standard encryption." },
  { q: "Do you ship outside Nepal?", a: "Currently, we ship within Nepal only. International shipping is coming soon. Subscribe to our newsletter to be the first to know when we go global." },
  { q: "What is included with each suit?", a: "Each product listing clearly states what's included (e.g., blazer + vest + trousers). Check the product details on the individual product page for specifics." },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary py-12 lg:py-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">Help Center</p>
          <h1 className="font-heading text-3xl lg:text-4xl text-primary-foreground">Frequently Asked Questions</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-20 max-w-3xl">
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-border rounded overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-4 lg:p-5 text-left hover:bg-cream-dark transition-colors"
              >
                <span className="font-heading text-sm lg:text-base pr-4">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-gold flex-shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-4 lg:px-5 pb-4 lg:pb-5 animate-fade-in">
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FAQ;
