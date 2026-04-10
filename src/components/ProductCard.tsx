import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

const ProductCard = ({ product }: { product: Product }) => {
  const [hovered, setHovered] = useState(false);
  const { toast } = useToast();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const isWishlisted = isInWishlist(product.id);

  const discount = (product.originalPrice && product.price)
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div
      className="group relative flex flex-col bg-transparent"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/5] overflow-hidden bg-white/50 mb-4">
        
        {/* Main Product Image with refined zoom */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Wishlist Action - Always visible but subtly styles on hover */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (isWishlisted) {
              removeFromWishlist(product.id);
              toast({
                title: "Removed from Wishlist",
                description: `${product.name} has been removed.`,
              });
            } else {
              addToWishlist(product);
              toast({
                title: "Added to Wishlist",
                description: `${product.name} is now saved.`,
              });
            }
          }}
          className="absolute top-4 right-4 z-10 p-2 transition-all duration-300"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-5 h-5 transition-colors duration-300 ${
              isWishlisted
                ? "text-gold fill-gold"
                : "text-foreground/50 hover:text-foreground"
            }`}
          />
        </button>

        {/* Badges */}
        {product.badge && (
          <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.2em] px-3 py-1 font-body shadow-sm">
            {product.badge}
          </span>
        )}
        {(!product.badge && discount) && (
          <span className="absolute top-4 left-4 bg-gold text-foreground text-[10px] font-bold px-2 py-1 uppercase tracking-widest shadow-sm">
            Save {discount}%
          </span>
        )}

        {/* Elegant 'Quick Shop' Bar */}
        <div 
          className={`absolute bottom-0 left-0 right-0 p-4 transform transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
            hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
              toast({
                title: "Added to Cart",
                description: `${product.name} was added to your cart.`,
              });
            }}
            className="w-full bg-primary/95 backdrop-blur-md text-primary-foreground py-3.5 flex items-center justify-center gap-2 uppercase tracking-widest text-xs font-semibold hover:bg-gold hover:text-black transition-colors duration-300"
          >
            <ShoppingBag size={14} /> Quick Add
          </button>
        </div>
      </Link>

      {/* Elegant Typography Info section below image */}
      <div className="flex flex-col items-center text-center px-2">
        <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2 font-body transition-colors duration-300 group-hover:text-gold">
          {product.category}
        </p>
        
        <Link to={`/product/${product.id}`} className="mb-2">
          <h3 className="font-heading text-sm md:text-base leading-snug text-foreground transition-colors duration-300">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-3">
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through decoration-muted-foreground/40 font-body">
              Rs. {product.originalPrice?.toLocaleString() ?? "0"}
            </span>
          )}
          <span className="font-heading text-base text-gold">
            Rs. {product.price?.toLocaleString() ?? "0"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
