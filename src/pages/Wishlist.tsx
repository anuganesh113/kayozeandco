import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/contexts/WishlistContext";
import { Link } from "react-router-dom";
import { Heart, MoveRight, ShoppingBag } from "lucide-react";

const Wishlist = () => {
  const { wishlist, wishlistCount } = useWishlist();

  return (
    <div className="min-h-screen bg-background flex flex-col pt-16">
      <Header />

      <main className="flex-1">
        {/* Wishlist Header */}
        <section className="bg-primary/5 py-12 lg:py-20 border-b border-gold/10">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <p className="text-gold text-[10px] uppercase tracking-[0.5em] font-body mb-4 animate-fade-in">
                Private Collection
              </p>
              <h1 className="font-heading text-4xl lg:text-5xl uppercase tracking-widest text-foreground mb-6">
                Your Selection
              </h1>
              <div className="w-16 h-px bg-gold/50 mx-auto"></div>
              {wishlistCount > 0 && (
                <p className="text-muted-foreground font-body text-sm mt-6 uppercase tracking-widest">
                  {wishlistCount} {wishlistCount === 1 ? "Item" : "Items"} Reserved
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
          {wishlistCount > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {wishlist.filter(p => p && p.id).map((product) => (
                <div key={product.id} className="animate-fade-in-up">
                  <ProductCard product={product} />
                  <div className="mt-4 flex justify-center">
                    {/* Add to Cart button specific for wishlist view if needed, but ProductCard has Quick Add */}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="max-w-4xl mx-auto flex flex-col items-center">
              <div className="relative w-full aspect-video overflow-hidden mb-12 bg-muted rounded-0 border border-gold/10 shadow-2xl">
                <img 
                  src="/images/wishlist-empty.png" 
                  alt="Empty Wishlist" 
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1594938298598-709772cd35fe?auto=format&fit=crop&q=80"; }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-primary/80 backdrop-blur-sm p-4 rounded-full border border-gold/20">
                     <Heart className="w-8 h-8 text-gold animate-pulse" />
                   </div>
                </div>
              </div>
              
              <h2 className="font-heading text-2xl lg:text-3xl uppercase tracking-widest mb-4">The Selection is Refining</h2>
              <p className="text-muted-foreground font-body text-center max-w-md mb-10 leading-relaxed font-light">
                Your wishlist is currently empty. Explore our latest collections to find high-end tailoring that defines your legacy.
              </p>
              
              <Link 
                to="/shop" 
                className="group inline-flex items-center gap-4 bg-primary text-primary-foreground px-12 py-5 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-gold hover:text-black transition-all duration-500 rounded-0"
              >
                Browse Collections <MoveRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          )}
        </section>

        {/* Curation Section (Visible when items are present) */}
        {wishlistCount > 0 && (
          <section className="bg-primary py-16 lg:py-24 border-t border-gold/10">
            <div className="container mx-auto px-4 text-center">
               <h3 className="font-heading text-xl lg:text-2xl text-white uppercase tracking-widest mb-4">Need Assistance?</h3>
               <p className="text-white/60 font-body text-sm mb-8 max-w-xl mx-auto">
                 Our dedicated styling consultants are available to help you finalize your selection from our the bespoke collections.
               </p>
               <Link to="/contact" className="text-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-gold/30 pb-1 hover:border-gold transition-colors">
                 Contact Concierge
               </Link>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Wishlist;
