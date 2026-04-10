import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, Minus, Plus, ChevronRight, Truck, RefreshCw, Shield, Check, Ruler, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const AccordionItem = ({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border py-4">
      <button 
        onClick={() => setOpen(!open)} 
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="font-heading tracking-widest uppercase text-xs sm:text-sm group-hover:text-gold transition-colors">{title}</span>
        <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180 text-gold" : "text-muted-foreground"}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
        <div className="text-muted-foreground text-sm font-body leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];
  
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  
  const { addToCart } = useCart();
  const { toast } = useToast();

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "You must select a size before adding to cart.",
        variant: "destructive"
      });
      return;
    }
    
    // Create a product clone with the selected size as default so cart can read it if needed.
    // However our context expects the size as the second argument.
    addToCart(product, selectedSize);
    toast({
      title: "Added to Cart",
      description: `${product.name} (Size: ${selectedSize}) was added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background selection:bg-gold/20 scroll-smooth">
      <Header />

      {/* Elegant Breadcrumb */}
      <div className="container mx-auto px-4 lg:px-8 py-6">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground font-body">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-gold transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section: Editorial Split Layout */}
      <section className="container mx-auto px-4 lg:px-8 pb-24">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* Left: Cinematic Image Gallery */}
          <div className="lg:w-[55%] xl:w-[60%] flex flex-col gap-4">
            {product.images.map((img, i) => (
              <div key={i} className="w-full bg-cream-dark overflow-hidden group border border-transparent hover:border-gold/20 transition-colors">
                <img
                  src={img}
                  alt={`${product.name} - View ${i + 1}`}
                  className="w-full h-auto object-cover transform transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>

          {/* Right: Sticky Information Panel */}
          <div className="lg:w-[45%] xl:w-[40%]">
            <div className="sticky top-28 pt-2 pb-12">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3 font-body">{product.category}</p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Price & Rating Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-border">
                <div className="flex items-end gap-3">
                  <span className="font-heading text-2xl text-gold">Rs. {product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-base text-muted-foreground line-through font-body mb-0.5">Rs. {product.originalPrice.toLocaleString()}</span>
                  )}
                  {discount && (
                    <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 uppercase tracking-widest shadow-sm mb-1 ml-2">
                      Save {discount}%
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className={i < Math.floor(product.rating) ? "text-gold fill-gold" : "text-border"} />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground font-body leading-none pt-0.5">({product.reviews})</span>
                </div>
              </div>

              {/* Minimalist Description */}
              <p className="text-muted-foreground text-sm font-body leading-relaxed mb-6 font-light">
                {product.description}
              </p>

              {/* Key Features Chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="inline-flex items-center gap-1.5 bg-cream px-3 py-1.5 text-xs font-body text-foreground border border-border">
                  <Check size={12} className="text-gold" /> {product.fabric}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-cream px-3 py-1.5 text-xs font-body text-foreground border border-border">
                  <Check size={12} className="text-gold" /> {product.fit} Tailored
                </span>
                <span className="inline-flex items-center gap-1.5 bg-cream px-3 py-1.5 text-xs font-body text-foreground border border-border">
                  <Check size={12} className="text-gold" /> Premium Construction
                </span>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-body">Select Size</p>
                  <button className="text-[10px] uppercase tracking-widest text-gold hover:text-foreground transition-colors font-body flex items-center gap-1">
                    <Ruler size={12} /> Size Guide
                  </button>
                </div>
                
                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`h-12 border transition-all duration-300 font-body text-sm ${
                        selectedSize === s
                          ? "bg-primary text-primary-foreground border-primary scale-[1.02] shadow-sm transform"
                          : "bg-transparent border-border hover:border-gold hover:text-gold text-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {/* Fit Message */}
                <p className="text-xs text-muted-foreground mt-3 italic font-light flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block"></span>
                  Model is 6'1" and wearing size 38R {product.fit}.
                </p>
              </div>

              {/* Actions Area */}
              <div className="flex flex-col gap-3 mb-10">
                <div className="flex gap-3">
                  {/* Quantity selector */}
                  <div className="w-32 flex items-center justify-between border border-border bg-transparent">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-muted-foreground hover:text-gold transition-colors">
                      <Minus size={14} />
                    </button>
                    <span className="font-body text-sm">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-3 text-muted-foreground hover:text-gold transition-colors">
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  {/* Add to Cart */}
                  <button 
                    onClick={handleAddToCart}
                    className="flex-1 bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-[0.2em] hover:bg-burgundy-dark transition-colors duration-300 flex items-center justify-center gap-2 relative overflow-hidden group"
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                    <ShoppingBag size={16} className="mb-0.5" />
                    Add to Cart
                  </button>

                  {/* Wishlist */}
                  <button 
                    onClick={() => setWishlisted(!wishlisted)}
                    className="w-14 border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold transition-colors duration-300 flex-shrink-0 bg-transparent"
                    aria-label="Add to wishlist"
                  >
                    <Heart size={18} className={`transition-colors ${wishlisted ? "fill-gold text-gold" : ""}`} />
                  </button>
                </div>
                <button className="w-full bg-gold text-foreground py-4 text-sm font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors duration-300">
                  Buy It Now
                </button>
              </div>

              {/* Trust Signals */}
              <div className="grid grid-cols-3 gap-2 py-6 border-y border-border mb-10 bg-cream/30">
                {[
                  { icon: Truck, label: "Free Shipping" },
                  { icon: RefreshCw, label: "7-Day Returns" },
                  { icon: Shield, label: "Secure Vault" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="text-center flex flex-col items-center justify-center">
                    <Icon size={18} className="text-gold mb-2" strokeWidth={1.5} />
                    <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-body">{label}</p>
                  </div>
                ))}
              </div>

              {/* Accordion Details */}
              <div className="space-y-1">
                <AccordionItem title="Fabric & Care" defaultOpen={true}>
                  <p className="mb-3">Masterfully constructed using {product.fabric}. This exquisite cloth guarantees breathability, drape, and enduring elegance.</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Dry clean only.</li>
                    <li>Use a cool iron or steam to remove wrinkles.</li>
                    <li>Store on a broad-shouldered hanger.</li>
                  </ul>
                </AccordionItem>
                <AccordionItem title="Shipping & Returns">
                  <p className="mb-2"><strong>Complimentary Shipping:</strong> Enjoy free standard shipping on orders over Rs. 15,000.</p>
                  <p><strong>Exchanges:</strong> We happily accept returns and exchanges within 7 days of delivery, provided the garment remains unworn and unaltered.</p>
                </AccordionItem>
                <AccordionItem title="Included Items">
                  <p>This product includes: <span className="text-foreground">{product.included.join(", ")}</span>.</p>
                  <p className="mt-2 text-xs italic">Note: Shirts, ties, and accessories shown in photography are sold separately unless explicitly stated.</p>
                </AccordionItem>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Storytelling Section (Below the Fold) */}
      <section className="bg-zinc-950 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-5xl mb-6 text-white">The Art of Tailoring</h2>
            <div className="w-16 h-[1px] bg-gold/50 mx-auto mb-8"></div>
            <p className="font-body text-white/80 leading-relaxed text-sm md:text-base font-light mb-10">
              True luxury lies in the details. Every piece from Kayoze & Co. is a testament to centuries-old sartorial traditions merged with modern sensibilities. 
              Our craftsmen dedicate meticulous hours to ensure that every lapel, every seam, and every buttonhole reflects absolute perfection.
              When you wear {product.name}, you aren't just wearing a suit; you are carrying a legacy.
            </p>
            <Link to="/about" className="inline-block border border-gold text-gold hover:bg-gold hover:text-black px-8 py-3 uppercase tracking-[0.2em] text-xs transition-colors duration-500 font-body">
              Discover Our Heritage
            </Link>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl mb-3">Complete The Look</h2>
            <p className="text-muted-foreground font-body text-xs uppercase tracking-widest">Curated additions for the modern gentleman</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;
