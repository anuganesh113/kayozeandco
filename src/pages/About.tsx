import Header from "@/components/Header";
import Footer from "@/components/Footer";
import aboutHero from "@/assets/about-hero.jpg";
import { Award, Gem, Heart, Target } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative h-[40vh] lg:h-[50vh] overflow-hidden">
        <img src={aboutHero} alt="About Kayoze & Co." className="w-full h-full object-cover" width={1920} height={700} />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">Our Story</p>
            <h1 className="font-heading text-4xl lg:text-5xl text-primary-foreground">About Kayoze & Co.</h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
          <h2 className="font-heading text-2xl lg:text-3xl mb-6">Redefining Men's Fashion</h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            Kayoze & Co. was born from a simple vision: every man deserves access to premium, well-crafted suits without the custom-tailoring price tag. Founded by passionate fashion enthusiasts, we blend timeless tailoring traditions with modern design sensibilities to create ready-made suits that feel bespoke.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed">
            Our collections are thoughtfully designed for the milestones of your life — from your first boardroom presentation to your wedding day. We source the finest fabrics from renowned mills, ensuring each piece meets the highest standards of quality and comfort.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Gem, title: "Premium Quality", desc: "Only the finest fabrics and materials make it into our collections." },
              { icon: Target, title: "Perfect Fit", desc: "Engineered sizing system for a fit that feels tailored to you." },
              { icon: Heart, title: "Customer First", desc: "Dedicated support team to ensure your complete satisfaction." },
              { icon: Award, title: "Trusted Brand", desc: "Thousands of gentlemen trust Kayoze & Co. for their finest moments." },
            ].map((v) => (
              <div key={v.title} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-gold/30 flex items-center justify-center">
                  <v.icon size={24} className="text-gold" />
                </div>
                <h3 className="font-heading text-lg mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm font-body">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2 font-body">Our Promise</p>
          <h2 className="font-heading text-2xl lg:text-3xl text-primary-foreground mb-6">Uncompromising Quality</h2>
          <p className="text-primary-foreground/60 font-body leading-relaxed">
            Every Kayoze & Co. suit undergoes rigorous quality checks — from fabric selection to final stitching. We believe in transparency, craftsmanship, and creating garments that stand the test of time. When you wear our suit, you wear our promise.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
