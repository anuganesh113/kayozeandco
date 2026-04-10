import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";

const Collections = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img 
          src="/images/collections-hero.png" 
          alt="Luxury Collections Campaign" 
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1594938298598-709772cd35fe?auto=format&fit=crop&q=80"; }}
        />
        <div className="relative z-20 text-center px-4 max-w-3xl mx-auto space-y-6">
          <p className="text-gold text-xs uppercase tracking-[0.5em] font-body animate-fade-in">Editorial Lookbook</p>
          <h1 className="font-heading text-5xl lg:text-7xl text-white tracking-widest uppercase">The Collections</h1>
          <div className="w-24 h-px bg-gold/50 mx-auto"></div>
          <p className="text-white/80 font-body text-base lg:text-lg tracking-wide max-w-xl mx-auto font-light">
            Discover our premium ready-made suits tailored for exceptional presence, from the boardroom to the altar.
          </p>
        </div>
      </section>

      <main className="flex-1 w-full bg-background pb-32">
        {/* Section 1: The Wedding Edit */}
        <section className="relative w-full h-[80vh] min-h-[600px] mt-1 lg:mt-2 group overflow-hidden">
          <img 
            src="/images/collections-wedding.png" 
            alt="The Wedding Edit" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10000ms] group-hover:scale-110 ease-linear"
            onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 flex flex-col justify-end p-8 lg:p-24 transition-opacity duration-700">
            <p className="text-gold text-xs uppercase tracking-[0.3em] font-body mb-4">Collection 01</p>
            <h2 className="font-heading text-4xl lg:text-6xl text-white uppercase tracking-wider mb-6">The Wedding Edit</h2>
            <p className="text-white/80 font-body text-sm lg:text-base max-w-md mb-8">
              Impeccable tailoring and luxurious fabrics crafted for life's most unforgettable moments. Make your entrance a masterpiece.
            </p>
            <Link to="/shop" className="inline-flex items-center gap-4 text-white uppercase tracking-widest text-xs font-bold border-b border-gold/50 pb-2 w-fit hover:border-gold hover:text-gold transition-all duration-300">
              Explore Wedding Suits <MoveRight size={16} />
            </Link>
          </div>
        </section>

        {/* Section 2: Split Asymmetrical Block (Business &  Tuxedo) */}
        <section className="container mx-auto px-4 py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center lg:items-start">
            
            {/* Business Block (Shifted Down visually on desktop) */}
            <div className="w-full lg:w-1/2 flex flex-col group lg:mt-24">
              <div className="relative aspect-[3/4] overflow-hidden mb-8">
                <img 
                  src="/images/collections-business.png" 
                  alt="Boardroom Essentials" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80"; }}
                />
              </div>
              <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em] font-body mb-3">Collection 02</p>
              <h3 className="font-heading text-3xl uppercase tracking-wider text-foreground mb-4">Boardroom Essentials</h3>
              <p className="text-muted-foreground font-body text-sm mb-6 leading-relaxed">
                Command authority with sharp, structured fits designed for the modern business landscape. Power dressing, redefined.
              </p>
              <Link to="/shop" className="inline-flex items-center gap-3 text-foreground uppercase tracking-widest text-xs font-bold hover:text-gold transition-colors">
                Shop Business Suits <MoveRight size={14} />
              </Link>
            </div>

            {/* Tuxedo Block (Higher up visually) */}
            <div className="w-full lg:w-1/2 flex flex-col group">
              <div className="relative aspect-[3/4] overflow-hidden mb-8">
                <img 
                  src="/images/collections-tuxedo.png" 
                  alt="Evening & Formal Gala" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&q=80"; }}
                />
              </div>
              <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em] font-body mb-3">Collection 03</p>
              <h3 className="font-heading text-3xl uppercase tracking-wider text-foreground mb-4">Evening & Gala</h3>
              <p className="text-muted-foreground font-body text-sm mb-6 leading-relaxed">
                Elevate your black-tie affair with tuxedos that blend classic sophistication and modern flair. Uncompromising elegance.
              </p>
              <Link to="/shop" className="inline-flex items-center gap-3 text-foreground uppercase tracking-widest text-xs font-bold hover:text-gold transition-colors">
                Shop Tuxedos <MoveRight size={14} />
              </Link>
            </div>

          </div>
        </section>

        {/* Section 3: Full-width Party Wear */}
        <section className="relative w-full h-[60vh] min-h-[500px] my-12 group overflow-hidden bg-foreground">
          <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/20 transition-colors duration-700"></div>
          <img 
            src="/images/collections-party.png" 
            alt="The After Hours" 
            className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-[10000ms] group-hover:scale-105 ease-linear"
            onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1592878940526-0214b0f374e2?auto=format&fit=crop&q=80"; }}
          />
          <div className="relative z-20 h-full flex flex-col items-center justify-center text-center p-8">
            <h2 className="font-heading text-4xl lg:text-6xl text-white uppercase tracking-widest mb-6 drop-shadow-md">The After Hours</h2>
            <p className="text-white/90 font-body text-sm lg:text-base max-w-lg mb-10 drop-shadow-sm font-light">
              Make a bold statement with our curated party wear collection. Luxurious velvets, striking colors, and sharp cuts for the night.
            </p>
            <Link to="/shop" className="bg-transparent border border-white text-white px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-white hover:text-black transition-all duration-300">
              Explore Party Wear
            </Link>
          </div>
        </section>

        {/* Section 4: Grid Blazers & New Arrivals */}
        <section className="container mx-auto px-4 py-24">
           <div className="text-center mb-16">
             <h2 className="font-heading text-3xl uppercase tracking-widest text-foreground">The Wardrobe Essentials</h2>
             <div className="w-12 h-px bg-gold mx-auto mt-6"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
              
              <Link to="/shop" className="group block relative aspect-square overflow-hidden bg-muted">
                <img src="/images/collections-blazers.png" alt="Blazers" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1592878904946-b3ce8ce2435e?auto=format&fit=crop&q=80"; }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white z-10 transition-transform duration-500 transform group-hover:-translate-y-2">
                   <h3 className="font-heading text-2xl uppercase tracking-widest mb-2">Refined Blazers</h3>
                   <span className="inline-block border-b border-white text-xs uppercase tracking-widest font-bold pb-1 group-hover:text-gold group-hover:border-gold transition-colors">Shop Now</span>
                </div>
              </Link>

              <Link to="/shop" className="group block relative aspect-square overflow-hidden bg-muted lg:mt-20">
                <img src="https://images.unsplash.com/photo-1614023342667-6f060e9d1e04?auto=format&fit=crop&q=80" alt="New Arrivals" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white z-10 transition-transform duration-500 transform group-hover:-translate-y-2">
                   <h3 className="font-heading text-2xl uppercase tracking-widest mb-2">New Arrivals</h3>
                   <span className="inline-block border-b border-white text-xs uppercase tracking-widest font-bold pb-1 group-hover:text-gold group-hover:border-gold transition-colors">Shop Now</span>
                </div>
              </Link>

           </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Collections;
