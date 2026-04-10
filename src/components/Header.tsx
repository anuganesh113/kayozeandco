import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Collections", to: "/collections" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="sticky top-0 z-50 bg-primary border-b border-gold/20">
      {/* Top bar */}
      <div className="bg-burgundy-dark text-primary-foreground text-center text-xs py-1.5 tracking-widest uppercase font-body">
        Free Shipping on Orders Above Rs. 15,000 | Use Code: KAYOZE10
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-primary-foreground hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="Kayoze & Co." className="h-10 lg:h-14 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`text-xs uppercase tracking-[0.15em] font-body transition-colors hover:text-gold ${
                  location.pathname === link.to
                    ? "text-gold"
                    : "text-primary-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/auth"
              className="text-primary-foreground/80 hover:text-gold transition-colors"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-primary-foreground/80 hover:text-gold transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link
              to="/wishlist"
              className="text-primary-foreground/80 hover:text-gold transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-burgundy-dark text-primary-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-gold/30">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="text-primary-foreground/80 hover:text-gold transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <input
              type="text"
              placeholder="Search for suits, blazers, tuxedos..."
              className="w-full bg-burgundy-dark/50 border border-gold/30 text-primary-foreground placeholder:text-primary-foreground/40 px-4 py-2.5 text-sm rounded focus:outline-none focus:border-gold transition-colors"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary border-t border-gold/10 animate-fade-in">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.15em] text-primary-foreground/80 hover:text-gold transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
