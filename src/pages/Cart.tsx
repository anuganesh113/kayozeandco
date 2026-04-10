import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";

const Cart = () => {
  const { cartItems, updateQty, removeItem } = useCart();
  const [coupon, setCoupon] = useState("");

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal >= 15000 ? 0 : 500;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-16">
        <h1 className="font-heading text-3xl mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground font-body mb-6">Your cart is empty</p>
            <Link to="/shop" className="bg-primary text-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-burgundy-dark transition-colors font-body">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border border-border rounded bg-background">
                  <Link to={`/product/${item.id}`} className="w-24 h-32 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" loading="lazy" width={96} height={128} />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between">
                      <div>
                        <Link to={`/product/${item.id}`} className="font-heading text-sm hover:text-gold transition-colors">{item.name}</Link>
                        <p className="text-xs text-muted-foreground font-body mt-1">Size: {item.selectedSize} | {item.colors[0]}</p>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-foreground transition-colors">
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-border rounded">
                        <button onClick={() => updateQty(item.id, -1)} className="p-2 hover:bg-muted transition-colors"><Minus size={12} /></button>
                        <span className="px-3 text-sm font-body">{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-2 hover:bg-muted transition-colors"><Plus size={12} /></button>
                      </div>
                      <span className="font-heading text-sm">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-cream-dark border border-border rounded p-6">
              <h2 className="font-heading text-lg mb-6">Order Summary</h2>

              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className="flex-1 border border-border px-3 py-2 text-sm font-body rounded focus:outline-none focus:border-gold bg-background"
                />
                <button className="bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold uppercase tracking-wider font-body rounded hover:bg-burgundy-dark transition-colors">
                  Apply
                </button>
              </div>

              <div className="space-y-3 text-sm font-body border-b border-border pb-4 mb-4">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>Rs. {subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{delivery === 0 ? "Free" : `Rs. ${delivery}`}</span></div>
              </div>

              <div className="flex justify-between font-heading text-lg mb-6">
                <span>Total</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-gold text-foreground text-center px-8 py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors font-body"
              >
                Proceed to Checkout
              </Link>
              <Link to="/shop" className="block text-center text-sm text-muted-foreground mt-4 hover:text-gold transition-colors font-body">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
