import { Link } from "react-router-dom";
import { Star, Truck, RefreshCw, Shield, CreditCard, Gem, Shirt } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import heroImg from "@/assets/hero-suit-alt.png";
import collectionBanner from "@/assets/collection-banner.jpg";
import weddingCat from "@/assets/categories/luxury-wedding-suit.png";
import businessCat from "@/assets/categories/business-suits.jpg";
import partyCat from "@/assets/categories/party-wear.jpg";
import tuxedoCat from "@/assets/categories/tuxedos.jpg";
import blazerCat from "@/assets/categories/blazers.jpg";
import newArrivalsCat from "@/assets/categories/new-arrivals.jpg";

const categories = [
  { name: "Wedding Suits", image: weddingCat },
  { name: "Business Suits", image: businessCat },
  { name: "Party Wear", image: partyCat },
  { name: "Tuxedos", image: tuxedoCat },
  { name: "Blazers", image: blazerCat },
  { name: "New Arrivals", image: newArrivalsCat },
];

const features = [
  { icon: Gem, title: "Premium Fabric", desc: "Sourced from the finest mills worldwide" },
  { icon: Shirt, title: "Perfect Fit", desc: "Tailored sizing for every body type" },
  { icon: Truck, title: "Fast Delivery", desc: "Free shipping across Nepal" },
  { icon: RefreshCw, title: "Easy Exchange", desc: "Hassle-free 7-day returns" },
  { icon: Shield, title: "Secure Payment", desc: "100% safe & encrypted" },
  { icon: CreditCard, title: "Multiple Payments", desc: "eSewa, Khalti, Fonepay & more" },
];

const testimonials = [
  { name: "Rahul S.", rating: 5, text: "Absolutely stunning suit! The fit was perfect right out of the box. Wore it to my brother's wedding and received so many compliments." },
  { name: "Aakash M.", rating: 5, text: "Best online suit shopping experience. The quality of fabric and stitching is outstanding for the price. Will definitely order again." },
  { name: "Bikash T.", rating: 4, text: "Great quality business suit. The charcoal color is exactly as shown. Delivery was prompt and packaging was premium." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative min-h-[90vh] lg:h-screen w-full overflow-hidden flex items-center">
        {/* Background Image & Cinematic Overlays */}
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Premium men's style" className="w-full h-full object-cover object-top lg:object-center" width={1920} height={1080} />
          {/* Deep dark gradient from left to ensure text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent" />
          {/* Bottom vignette for smooth transition to next sections and trust indicators backdrop */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
        </div>
        
        {/* Main Content */}
        <div className="container relative z-10 mx-auto px-4 lg:px-8 mt-12 md:mt-0">
          {/* Asymmetrical elegant text container with gold border */}
          <div className="max-w-2xl animate-fade-in flex flex-col items-start border-l-2 border-gold/40 pl-6 md:pl-10">
            <span className="text-gold text-xs uppercase tracking-[0.4em] mb-6 font-body font-semibold">
              Kayoze&Co. Exclusive
            </span>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-[5rem] text-white leading-[1.05] mb-6 drop-shadow-xl">
              Dress Sharp.<br className="hidden sm:block"/> Look Powerful.
            </h1>
            
            <p className="text-white/80 text-base md:text-lg mb-10 font-body leading-relaxed max-w-lg font-light tracking-wide">
              Luxury ready-made suits crafted for weddings, business, and special occasions. Tailored for presence.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
              <Link
                to="/shop"
                className="bg-gold hover:bg-gold-light text-black px-10 py-4 text-sm font-semibold uppercase tracking-[0.15em] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:shadow-[0_0_30px_rgba(212,175,55,0.45)] font-body text-center"
              >
                Shop Now
              </Link>
              <Link
                to="/shop"
                className="group relative overflow-hidden backdrop-blur-sm border border-white/20 hover:border-gold/60 text-white px-10 py-4 text-sm font-semibold uppercase tracking-[0.15em] transition-all duration-500 font-body text-center"
              >
                <span className="relative z-10 group-hover:text-gold-light transition-colors duration-500">
                  Explore Collection
                </span>
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            </div>
          </div>
        </div>

        {/* Elegant Trust Indicators Bar (Absolute Bottom) */}
        <div className="absolute bottom-0 left-0 w-full z-10 border-t border-white/10 bg-black/40 backdrop-blur-md hidden sm:block">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-5 overflow-x-auto hide-scrollbar gap-8">
              <div className="flex items-center gap-3 whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity cursor-default">
                <Gem size={18} className="text-gold" />
                <span className="text-white/90 text-xs font-body tracking-[0.2em] uppercase">Premium Fabric</span>
              </div>
              <div className="flex items-center gap-3 whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity cursor-default">
                <Shirt size={18} className="text-gold" />
                <span className="text-white/90 text-xs font-body tracking-[0.2em] uppercase">Tailored Fit</span>
              </div>
              <div className="flex items-center gap-3 whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity cursor-default">
                <Truck size={18} className="text-gold" />
                <span className="text-white/90 text-xs font-body tracking-[0.2em] uppercase">Fast Delivery</span>
              </div>
              <div className="flex items-center gap-3 whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity cursor-default">
                <RefreshCw size={18} className="text-gold" />
                <span className="text-white/90 text-xs font-body tracking-[0.2em] uppercase">Easy Exchange</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Categories */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          
          {/* Luxury Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-12 bg-gold"></div>
                <p className="text-gold text-xs uppercase tracking-[0.3em] font-body font-semibold">
                  Kayoze&Co. Collections
                </p>
              </div>
              <h2 className="font-heading text-4xl lg:text-5xl text-burgundy-dark leading-[1.1]">
                Curated For The<br/> Modern Gentleman
              </h2>
            </div>
            <p className="text-muted-foreground font-body max-w-sm md:text-right text-sm leading-relaxed">
              Discover premium ready-made suits designed for every occasion. Masterfully crafted for uncompromising elegance.
            </p>
          </div>

          {/* Asymmetrical Masonry Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-[350px] lg:auto-rows-[340px]">
            {categories.map((cat, index) => {
              // Asymmetrical Grid Map Logic
              let spanClass = "";
              if (index === 0) spanClass = "md:col-span-2 md:row-span-2"; // Wedding Suites
              else if (index === 1) spanClass = "lg:col-span-1 lg:row-span-2 md:col-span-2 md:row-span-1"; // Business Suites
              else if (index === 2) spanClass = "lg:col-span-1 lg:row-span-1 md:col-span-1 md:row-span-1"; // Party Wear
              else if (index === 3) spanClass = "lg:col-span-1 lg:row-span-1 md:col-span-1 md:row-span-1"; // Tuxedos
              else if (index === 4) spanClass = "lg:col-span-2 lg:row-span-1 md:col-span-1 md:row-span-1"; // Blazers
              else if (index === 5) spanClass = "lg:col-span-2 lg:row-span-1 md:col-span-1 md:row-span-1"; // New Arrivals

              return (
                <Link
                  key={cat.name}
                  to="/shop"
                  className={`group relative overflow-hidden bg-black ${spanClass}`}
                >
                  {/* Image with slow cinematic zoom */}
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  
                  {/* Premium multi-stop overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 opacity-70 group-hover:opacity-90 transition-opacity duration-1000" />
                  
                  {/* Inner Content & Frame */}
                  <div className="absolute inset-4 flex flex-col justify-end border border-white/0 group-hover:border-white/20 transition-colors duration-1000 p-6 lg:p-8">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                      <h3 className="font-heading text-2xl lg:text-3xl text-white mb-2 tracking-wide drop-shadow-md">
                        {cat.name}
                      </h3>
                      <div className="flex items-center gap-3 overflow-hidden mt-1">
                        <span className="text-gold text-xs uppercase tracking-widest font-body opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-700 delay-100 ease-out">
                          Explore Collection
                        </span>
                        <div className="h-[1px] w-0 bg-gold group-hover:w-8 transition-all duration-1000 delay-200 ease-out"></div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 lg:py-32 bg-cream-dark flex flex-col items-center">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="w-[1px] h-12 bg-gold/50 mb-6"></div>
            <p className="text-gold text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 font-['Montserrat']">
              Customer Favorites
            </p>
            <h2 className="font-['Cinzel'] text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Signature Styles
            </h2>
            <p className="max-w-xl mx-auto text-muted-foreground font-['Montserrat'] text-base leading-relaxed">
              Discover the most loved ready-made suits chosen for style, confidence, and occasion. Experience the pinnacle of modern luxury.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-16">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-4 bg-transparent text-primary px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all hover:text-gold"
            >
              <span className="h-[1px] w-8 bg-primary group-hover:bg-gold transition-colors"></span>
              View All Products
              <span className="h-[1px] w-8 bg-primary group-hover:bg-gold transition-colors"></span>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">Just Dropped</p>
            <h2 className="font-heading text-3xl lg:text-4xl">New Arrivals</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(3, 6).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">The Kayoze Promise</p>
            <h2 className="font-heading text-3xl lg:text-4xl text-primary-foreground">Why Choose Us</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((f) => (
              <div key={f.title} className="text-center group">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-colors duration-300">
                  <f.icon size={22} className="text-gold group-hover:text-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-sm lg:text-base text-primary-foreground mb-1">{f.title}</h3>
                <p className="text-primary-foreground/50 text-xs font-body">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Banner */}
      <section className="relative h-[50vh] lg:h-[60vh] overflow-hidden">
        <img src={collectionBanner} alt="Collection" className="w-full h-full object-cover" loading="lazy" width={1920} height={800} />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="animate-fade-in">
            <h2 className="font-heading text-3xl lg:text-5xl text-primary-foreground mb-4">
              Find the Perfect Suit<br />for Every Occasion
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Link
                to="/shop"
                className="bg-gold text-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors font-body"
              >
                Wedding Collection
              </Link>
              <Link
                to="/shop"
                className="border border-gold text-gold px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-gold hover:text-foreground transition-colors font-body"
              >
                Office Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Size Guide Promo */}
      <section className="py-16 lg:py-24 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">Perfect Fit Guarantee</p>
            <h2 className="font-heading text-3xl lg:text-4xl mb-4">Not Sure About Your Size?</h2>
            <p className="text-muted-foreground font-body mb-8 leading-relaxed">
              Use our comprehensive size guide with model references and measurements to find your perfect fit. Easy size selection, fit guidance, and a detailed size chart make ordering simple.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-burgundy-dark transition-colors font-body"
            >
              View Size Guide
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-zinc-950 text-white flex flex-col items-center">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-center text-center mb-20">
            <div className="w-[1px] h-12 bg-gold/50 mb-6"></div>
            <p className="text-gold text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 font-['Montserrat']">
              Trusted by Gentlemen
            </p>
            <h2 className="font-['Cinzel'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Client Legacy
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            {testimonials.map((t, i) => (
              <div key={i} className="flex flex-col relative pt-10 px-2 lg:px-6">
                {/* Massive Decorative Quote Mark */}
                <div className="absolute top-0 left-0 text-9xl text-white/5 font-serif leading-none select-none pointer-events-none -translate-x-4 -translate-y-8">
                  "
                </div>
                
                {/* Rich Content block */}
                <div className="relative z-10 flex flex-col grow">
                  <p className="text-white/80 text-base md:text-lg font-['Montserrat'] leading-relaxed mb-10 italic font-light grow">
                    {t.text}
                  </p>
                  
                  <div className="mt-auto">
                    <div className="w-12 h-[1px] bg-gold/50 mb-6"></div>
                    <p className="font-['Cinzel'] text-lg text-white mb-3 tracking-wider">{t.name}</p>
                    <div className="flex gap-1.5 opacity-90">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={12} className="text-gold fill-gold" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram / Lookbook */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">@kayozeandco</p>
          <h2 className="font-heading text-3xl lg:text-4xl text-primary-foreground mb-8">Follow Our Style</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {products.map((p) => (
              <div key={p.id} className="aspect-square overflow-hidden group rounded">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width={300}
                  height={300}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
