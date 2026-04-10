import { useState, useMemo } from "react";
import { SlidersHorizontal, ChevronDown, Check, X, Shield, Truck, RefreshCcw, Lock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const CATEGORIES = ["All", "Wedding", "Business", "Blazers", "Tuxedos", "Formal"];
const SIZES = ["S", "M", "L", "XL", "XXL"];
const FITS = ["Slim Fit", "Regular Fit", "Tailored Fit"];
const COLORS = ["Navy", "Black", "Charcoal", "Beige", "Gray", "Blue"];

const Shop = () => {
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedFits, setSelectedFits] = useState<string[]>([]);
  
  // Handlers for toggles
  const toggleSize = (size: string) => 
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
    
  const toggleFit = (fit: string) => 
    setSelectedFits(prev => prev.includes(fit) ? prev.filter(f => f !== fit) : [...prev, fit]);

  // Derived filtered products
  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (activeCategory !== "All") {
      // Very basic filtering simulator. Usually would check product.category or tags
      result = result.filter(p => p.category?.toLowerCase().includes(activeCategory.toLowerCase()));
      // Fallback if no matching category, return some so page isn't totally empty during demo
      if (result.length === 0) result = [...products].slice(0, 4); 
    }
    // Sorting (basic simulator)
    if (sortBy === "low-high") result.sort((a, b) => a.price - b.price);
    if (sortBy === "high-low") result.sort((a, b) => b.price - a.price);
    
    return result;
  }, [activeCategory, sortBy, selectedSizes, selectedFits]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Luxury Hero Banner */}
      <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="/images/shop-banner.png" 
          alt="Luxury Tailoring" 
          className="absolute inset-0 w-full h-full object-cover scale-105"
          onError={(e) => {
            // Fallback Unsplash image if local not found
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1593030761757-71fae45fa0e6?auto=format&fit=crop&q=80";
          }}
        />
        <div className="relative z-20 text-center px-4 max-w-2xl mx-auto space-y-4">
          <p className="text-gold text-xs uppercase tracking-[0.4em] font-body">Kayoze & Co.</p>
          <h1 className="font-heading text-4xl lg:text-5xl text-white tracking-wide">The Collection</h1>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4 mb-4"></div>
          <p className="text-white/80 font-body text-sm tracking-wide max-w-md mx-auto">
            Discover our meticulously curated collection of premium ready-made suits, tailored for exceptional presence.
          </p>
        </div>
      </section>

      {/* Category Pills Navigation */}
      <div className="bg-background border-b border-border sticky top-16 z-30">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto hide-scrollbar py-4 gap-6 items-center justify-start lg:justify-center">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap pb-1 uppercase tracking-widest text-xs font-body transition-all duration-300 ${
                  activeCategory === cat 
                    ? "text-gold border-b border-gold" 
                    : "text-muted-foreground hover:text-foreground border-b border-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12 flex-1">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 pb-6 border-b border-border gap-4">
          <div className="flex items-center gap-6 w-full sm:w-auto">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-sm uppercase tracking-widest font-body text-foreground hover:text-gold transition-colors py-2"
            >
              <SlidersHorizontal size={14} />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
            <span className="hidden sm:inline w-px h-4 bg-border"></span>
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-body hidden sm:block">
              {filteredProducts.length} Results
            </p>
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-body">Sort By:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-transparent border-none text-sm font-body text-foreground py-2 pr-6 focus:outline-none focus:ring-0 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivls</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
              <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start relative">
          
          {/* Custom Luxury Filters Sidebar */}
          <aside 
            className={`transition-all duration-500 ease-in-out ${
              showFilters 
                ? "lg:w-64 opacity-100 max-h-[2000px] mb-8 lg:mb-0 lg:sticky lg:top-40" 
                : "lg:w-0 opacity-0 max-h-0 lg:max-h-none overflow-hidden"
            }`}
          >
            <div className="w-full lg:w-64 space-y-8 pr-4">
              {/* Active Filters Display */}
              {(selectedSizes.length > 0 || selectedFits.length > 0) && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-heading text-sm uppercase tracking-wider">Active Filters</h4>
                    <button 
                      onClick={() => { setSelectedSizes([]); setSelectedFits([]); }}
                      className="text-[10px] uppercase tracking-wider text-muted-foreground hover:text-gold"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[...selectedSizes, ...selectedFits].map(f => (
                      <span key={f} className="inline-flex items-center gap-1 bg-border/50 text-xs px-2 py-1 rounded-sm">
                        {f} <X size={10} className="cursor-pointer hover:text-red-500" onClick={() => {
                          if (selectedSizes.includes(f)) toggleSize(f);
                          if (selectedFits.includes(f)) toggleFit(f);
                        }}/>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes Filter */}
              <div>
                <h4 className="font-heading text-sm mb-4 uppercase tracking-wider border-b border-border pb-2">Size</h4>
                <div className="grid grid-cols-4 gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`h-10 flex items-center justify-center text-xs font-body transition-all duration-300 border ${
                        selectedSizes.includes(size)
                          ? "bg-foreground text-background border-foreground"
                          : "bg-transparent text-foreground border-border hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fit Filter */}
              <div>
                <h4 className="font-heading text-sm mb-4 uppercase tracking-wider border-b border-border pb-2">Fit</h4>
                <div className="space-y-3">
                  {FITS.map((fit) => (
                    <label key={fit} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                        selectedFits.includes(fit) ? "border-gold bg-gold" : "border-muted-foreground group-hover:border-foreground"
                      }`}>
                        {selectedFits.includes(fit) && <Check size={12} className="text-black" />}
                      </div>
                      <span className={`text-sm font-body transition-colors ${
                        selectedFits.includes(fit) ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                      }`}>
                        {fit}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h4 className="font-heading text-sm mb-4 uppercase tracking-wider border-b border-border pb-2">Color</h4>
                <div className="space-y-3">
                  {COLORS.map((color) => (
                    <label key={color} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-4 h-4 border border-muted-foreground group-hover:border-foreground transition-colors relative flex items-center justify-center rounded-full overflow-hidden">
                          {/* visual color representation (mocked) */}
                          <div className={`w-3 h-3 rounded-full bg-${color.toLowerCase() === 'navy' ? '[#000080]' : color.toLowerCase() === 'charcoal' ? '[#36454F]' : 'black'}`}></div>
                      </div>
                      <span className="text-sm font-body text-muted-foreground group-hover:text-foreground transition-colors">
                        {color}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1 w-full transition-all duration-500 ease-in-out">
            {filteredProducts.length === 0 ? (
              // Empty State
              <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-border p-8">
                <p className="text-muted-foreground font-body mb-4">No products found matching your current selection.</p>
                <button 
                  onClick={() => { setActiveCategory("All"); setSelectedSizes([]); setSelectedFits([]); }}
                  className="bg-primary text-primary-foreground px-8 py-3 text-sm tracking-widest uppercase hover:bg-gold hover:text-black transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${showFilters ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-x-6 gap-y-12 transition-all duration-500`}>
                  {filteredProducts.map((p) => (
                     <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                
                {/* Pagination / Load More */}
                <div className="mt-20 flex justify-center border-t border-border pt-12">
                   <button className="border border-foreground bg-transparent text-foreground px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] relative overflow-hidden group">
                     <div className="absolute inset-0 h-full w-0 bg-gold group-hover:w-full transition-all duration-500 ease-out z-0"></div>
                     <span className="relative z-10 group-hover:text-black transition-colors duration-500">Load More Products</span>
                   </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Trust Signals Section */}
      <section className="bg-muted py-12 mt-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-border">
            <div className="flex flex-col items-center gap-3 px-4">
              <Truck size={24} strokeWidth={1} className="text-gold" />
              <h5 className="font-heading text-sm uppercase tracking-widest text-foreground">Complimentary Shipping</h5>
              <p className="text-xs text-muted-foreground font-body">On all orders above Rs. 15,000</p>
            </div>
            <div className="flex flex-col items-center gap-3 px-4">
              <RefreshCcw size={24} strokeWidth={1} className="text-gold" />
              <h5 className="font-heading text-sm uppercase tracking-widest text-foreground">14-Day Returns</h5>
              <p className="text-xs text-muted-foreground font-body">Hassle-free return policy</p>
            </div>
            <div className="flex flex-col items-center gap-3 px-4">
              <Shield size={24} strokeWidth={1} className="text-gold" />
              <h5 className="font-heading text-sm uppercase tracking-widest text-foreground">Premium Quality</h5>
              <p className="text-xs text-muted-foreground font-body">Expertly crafted materials</p>
            </div>
            <div className="flex flex-col items-center gap-3 px-4">
              <Lock size={24} strokeWidth={1} className="text-gold" />
              <h5 className="font-heading text-sm uppercase tracking-widest text-foreground">Secure Checkout</h5>
              <p className="text-xs text-muted-foreground font-body">Encrypted payment processing</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;
