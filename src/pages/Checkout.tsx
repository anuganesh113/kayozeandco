import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { Shield } from "lucide-react";

const paymentMethods = [
  { id: "cod", label: "Cash on Delivery" },
  { id: "esewa", label: "eSewa" },
  { id: "khalti", label: "Khalti" },
  { id: "fonepay", label: "Fonepay" },
  { id: "card", label: "Credit / Debit Card" },
];

const Checkout = () => {
  const [payment, setPayment] = useState("cod");
  const orderItems = products.slice(0, 2).map((p) => ({ ...p, quantity: 1 }));
  const subtotal = orderItems.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-16">
        <h1 className="font-heading text-3xl mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Billing */}
            <div>
              <h2 className="font-heading text-lg mb-4">Billing Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", type: "text", placeholder: "John Doe" },
                  { label: "Phone Number", type: "tel", placeholder: "+977 98XXXXXXXX" },
                  { label: "Email", type: "email", placeholder: "john@email.com", full: true },
                  { label: "Address", type: "text", placeholder: "Street address", full: true },
                  { label: "City", type: "text", placeholder: "City" },
                  { label: "State / Province", type: "text", placeholder: "Province" },
                  { label: "Postal Code", type: "text", placeholder: "44600" },
                ].map((field) => (
                  <div key={field.label} className={field.full ? "md:col-span-2" : ""}>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2 font-body">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full border border-border px-4 py-2.5 text-sm font-body rounded focus:outline-none focus:border-gold bg-background transition-colors"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="font-heading text-lg mb-4">Payment Method</h2>
              <div className="space-y-3">
                {paymentMethods.map((m) => (
                  <label
                    key={m.id}
                    className={`flex items-center gap-3 p-4 border rounded cursor-pointer transition-colors ${
                      payment === m.id ? "border-gold bg-gold/5" : "border-border hover:border-gold/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={m.id}
                      checked={payment === m.id}
                      onChange={() => setPayment(m.id)}
                      className="text-gold focus:ring-gold"
                    />
                    <span className="text-sm font-body">{m.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-cream-dark border border-border rounded p-6 sticky top-28">
              <h2 className="font-heading text-lg mb-6">Order Summary</h2>
              <div className="space-y-4 border-b border-border pb-4 mb-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img src={item.image} alt={item.name} className="w-14 h-18 object-cover rounded" loading="lazy" width={56} height={72} />
                    <div className="flex-1 min-w-0">
                      <p className="font-heading text-xs truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground font-body">Qty: {item.quantity}</p>
                      <p className="text-sm font-body mt-1">Rs. {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm font-body border-b border-border pb-4 mb-4">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>Rs. {subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>Free</span></div>
              </div>
              <div className="flex justify-between font-heading text-lg mb-6">
                <span>Total</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <button className="w-full bg-gold text-foreground py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors font-body">
                Place Order
              </button>
              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground font-body">
                <Shield size={14} className="text-gold" />
                Secure & Encrypted Checkout
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
