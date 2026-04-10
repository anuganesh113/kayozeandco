import Header from "@/components/Header";
import Footer from "@/components/Footer";

const policies = [
  {
    title: "Shipping Policy",
    content: [
      "We offer free standard shipping on all orders above Rs. 15,000 within Nepal.",
      "Standard delivery takes 3-5 business days. Express delivery (1-2 business days) is available in major cities for an additional fee.",
      "All orders are carefully packaged in premium garment boxes to ensure your suit arrives in perfect condition.",
      "You will receive a tracking number via SMS and email once your order ships.",
      "For bulk or wedding group orders, please contact us directly for special shipping arrangements.",
    ],
  },
  {
    title: "Return & Exchange Policy",
    content: [
      "We accept returns and exchanges within 7 days of delivery.",
      "Items must be unused, unworn, and in their original condition with all tags attached.",
      "To initiate a return, contact our support team via email or phone with your order number.",
      "Refunds are processed within 5-7 business days after we receive and inspect the returned item.",
      "Exchange items are shipped within 2-3 business days after receiving the returned product.",
      "Custom or altered items are not eligible for return or exchange.",
    ],
  },
  {
    title: "Privacy Policy",
    content: [
      "Kayoze & Co. is committed to protecting your personal information and privacy.",
      "We collect only the information necessary to process your orders and provide excellent customer service.",
      "Your personal data is securely stored and never shared with third parties without your consent.",
      "We use industry-standard encryption (SSL) to protect all payment transactions.",
      "You may request access to, correction, or deletion of your personal data at any time by contacting us.",
    ],
  },
  {
    title: "Terms & Conditions",
    content: [
      "By placing an order on our website, you agree to these terms and conditions.",
      "All prices listed are in Nepalese Rupees (NPR) and inclusive of applicable taxes.",
      "Product colors may vary slightly from images due to screen settings and photography lighting.",
      "We reserve the right to cancel or refuse any order due to stock unavailability or suspected fraud.",
      "Kayoze & Co. reserves the right to modify these terms at any time. Changes will be reflected on this page.",
    ],
  },
];

const Policy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary py-12 lg:py-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">Legal</p>
          <h1 className="font-heading text-3xl lg:text-4xl text-primary-foreground">Our Policies</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-20 max-w-3xl">
        <div className="space-y-12">
          {policies.map((policy) => (
            <div key={policy.title}>
              <h2 className="font-heading text-xl lg:text-2xl mb-4 pb-2 border-b border-gold/20">{policy.title}</h2>
              <ul className="space-y-3">
                {policy.content.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground font-body leading-relaxed flex gap-2">
                    <span className="text-gold mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Policy;
