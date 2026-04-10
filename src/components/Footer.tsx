import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter */}
      <div className="border-b border-gold/10">
        <div className="container mx-auto px-4 lg:px-8 py-12 text-center">
          <h3 className="font-heading text-2xl lg:text-3xl mb-2">
            Get Exclusive Offers & New Arrivals First
          </h3>
          <p className="text-primary-foreground/60 text-sm mb-6 font-body">
            Join the Kayoze & Co. community for early access to new collections and special offers.
          </p>
          <div className="flex max-w-md mx-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-burgundy-dark/50 border border-gold/30 text-primary-foreground placeholder:text-primary-foreground/40 px-4 py-2.5 text-sm rounded focus:outline-none focus:border-gold transition-colors"
            />
            <button className="bg-gold text-foreground px-6 py-2.5 text-sm font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors rounded">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <img src={logo} alt="Kayoze & Co." className="h-12 mb-4" />
            <p className="text-primary-foreground/60 text-sm leading-relaxed font-body">
              Premium ready-made suits for the modern gentleman. Crafted with precision, designed for distinction.
            </p>
            <div className="flex gap-3 mt-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center text-primary-foreground/60 hover:text-gold hover:border-gold transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-2 text-sm font-body">
              {["Home", "Shop", "About Us", "Contact", "FAQ"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-primary-foreground/60 hover:text-gold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4 text-gold">Categories</h4>
            <ul className="space-y-2 text-sm font-body">
              {["Wedding Suits", "Business Suits", "Party Wear", "Tuxedos", "Blazers", "New Arrivals"].map(
                (item) => (
                  <li key={item}>
                    <Link to="/shop" className="text-primary-foreground/60 hover:text-gold transition-colors">
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4 text-gold">Customer Support</h4>
            <ul className="space-y-2 text-sm font-body">
              {[
                { label: "Shipping Policy", to: "/policy" },
                { label: "Return & Exchange", to: "/policy" },
                { label: "Privacy Policy", to: "/policy" },
                { label: "Terms & Conditions", to: "/policy" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-primary-foreground/60 hover:text-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 text-sm text-primary-foreground/60 font-body">
              <div className="flex items-center gap-2 mb-1">
                <Mail size={14} />
                support@kayoze.com
              </div>
              <div>+977-9800000000</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gold/10 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-primary-foreground/40 font-body">
          © {new Date().getFullYear()} Kayoze & Co. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
