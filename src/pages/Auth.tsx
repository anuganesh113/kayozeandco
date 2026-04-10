import { useState } from "react";
import { Link } from "react-router-dom";
import { MoveLeft, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import authBg from "@/assets/auth-bg.png";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleToggle = () => {
    setIsLogin(!isLogin);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: isLogin ? "Welcome back" : "Account created",
        description: isLogin ? "Successfully signed in to your portal." : "Welcome to the Kayoze & Co. family.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white selection:bg-gold/30">
      
      {/* Left Side: Brand Visual (Desktop only or stacked top on mobile) */}
      <div className="relative hidden lg:flex flex-col justify-end p-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={authBg} 
            alt="Luxury Menswear Campaign" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 space-y-4 animate-fade-in-up">
          <Link to="/" className="inline-flex items-center text-white/70 hover:text-white transition-colors gap-2 text-xs uppercase tracking-widest mb-8">
            <MoveLeft size={14} /> Back to Maison
          </Link>
          <h1 className="text-4xl xl:text-5xl font-heading text-white leading-tight">
            Welcome to <br />
            <span className="text-gold">Premium Style</span>
          </h1>
          <p className="text-white/60 font-body text-sm max-w-md tracking-wide">
            Access your exclusive wardrobe, track bespoke orders, and manage your private selection of the finest menswear.
          </p>
        </div>
      </div>

      {/* Right Side: Form Area */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12 lg:p-20 relative overflow-hidden bg-ivory/5">
        <div className="absolute top-0 right-0 p-8 lg:hidden">
            <Link to="/" className="text-burgundy/60 hover:text-burgundy transition-colors uppercase text-[10px] tracking-[0.2em] font-bold">
                Close
            </Link>
        </div>

        <div className="w-full max-w-md space-y-10">
          {/* Header */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-heading text-primary tracking-tight">
              {isLogin ? "Sign In" : "Create Account"}
            </h2>
            <p className="text-muted-foreground text-sm font-body">
              {isLogin 
                ? "Enter your credentials to access your portal" 
                : "Join our exclusive circle of gentlemen"}
            </p>
          </div>



          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2 group">
                <Label htmlFor="fullname" className="text-[10px] uppercase tracking-widest text-muted-foreground group-focus-within:text-gold transition-colors">Full Name</Label>
                <Input 
                  id="fullname" 
                  type="text" 
                  placeholder="Arthur Shelby" 
                  required 
                  className="h-12 border-gold/10 focus-visible:ring-gold/30 bg-white/50"
                />
              </div>
            )}

            <div className="space-y-2 group">
              <Label htmlFor="email" className="text-[10px] uppercase tracking-widest text-muted-foreground group-focus-within:text-gold transition-colors">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="arthur@kayoze.com" 
                required 
                className="h-12 border-gold/10 focus-visible:ring-gold/30 bg-white/50"
              />
            </div>

            <div className="space-y-2 group">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-[10px] uppercase tracking-widest text-muted-foreground group-focus-within:text-gold transition-colors">Password</Label>
                {isLogin && (
                  <button type="button" className="text-[10px] uppercase tracking-widest text-gold hover:text-burgundy-light font-bold transition-colors">
                    Forgot?
                  </button>
                )}
              </div>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                required 
                className="h-12 border-gold/10 focus-visible:ring-gold/30 bg-white/50"
              />
            </div>

            {!isLogin && (
              <div className="space-y-2 group">
                <Label htmlFor="confirmPassword" className="text-[10px] uppercase tracking-widest text-muted-foreground group-focus-within:text-gold transition-colors">Confirm Password</Label>
                <Input 
                  id="confirmPassword" 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  className="h-12 border-gold/10 focus-visible:ring-gold/30 bg-white/50"
                />
              </div>
            )}

            {isLogin && (
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" className="border-gold/30 data-[state=checked]:bg-gold" />
                <label 
                  htmlFor="remember" 
                  className="text-xs text-muted-foreground font-body leading-none cursor-pointer"
                >
                  Remember me for future visits
                </label>
              </div>
            )}

            {!isLogin && (
                <div className="space-y-4 pt-2">
                    <div className="space-y-2 group">
                        <Label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-muted-foreground group-focus-within:text-gold transition-colors">Phone Number (Optional)</Label>
                        <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+1 234 567 890" 
                        className="h-12 border-gold/10 focus-visible:ring-gold/30 bg-white/50"
                        />
                    </div>
                    
                    <div className="space-y-2 group">
                        <Label className="text-[10px] uppercase tracking-widest text-muted-foreground group-focus-within:text-gold transition-colors">Style Preference</Label>
                        <Select>
                            <SelectTrigger className="h-12 border-gold/10 focus:ring-gold/30 bg-white/50 text-xs text-muted-foreground">
                                <SelectValue placeholder="Select your primary style" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-gold/10">
                                <SelectItem value="business" className="text-xs font-body hover:bg-gold/5">Business Classic</SelectItem>
                                <SelectItem value="wedding" className="text-xs font-body hover:bg-gold/5">Wedding & Ceremony</SelectItem>
                                <SelectItem value="casual" className="text-xs font-body hover:bg-gold/5">Modern Casual Luxury</SelectItem>
                                <SelectItem value="blacktie" className="text-xs font-body hover:bg-gold/5">Black Tie & Evening</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            )}

            {!isLogin && (
              <div className="flex gap-1 pt-2 pb-2">
                  {[1,2,3,4].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full ${i <= 2 ? 'bg-gold/40' : 'bg-gold/10'}`}></div>
                  ))}
                  <span className="text-[8px] uppercase tracking-widest text-muted-foreground/60 ml-2">Strength</span>
              </div>
            )}

            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-14 bg-primary hover:bg-gold text-white hover:text-black font-semibold uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-xl shadow-primary/10"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {isLogin ? "Sign In" : "Create Account"} <ArrowRight size={14} />
                </div>
              )}
            </Button>
          </form>

          {/* Toggle */}
          <div className="text-center pt-4">
            <button 
              onClick={handleToggle}
              className="text-sm font-body text-muted-foreground transition-colors hover:text-gold"
            >
              {isLogin ? (
                <span>New here? <span className="text-gold font-bold">Create account</span></span>
              ) : (
                <span>Already have an account? <span className="text-gold font-bold">Sign in</span></span>
              )}
            </button>
          </div>

          {/* Security Trust */}
          <div className="flex items-center justify-center gap-6 pt-10 opacity-40">
            <div className="flex items-center gap-2">
                <Lock size={12} className="text-primary" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Encrypted</span>
            </div>
            <div className="w-1 h-1 bg-gold/50 rounded-full"></div>
            <div className="text-[10px] uppercase tracking-widest font-bold">Secure Access</div>
          </div>
        </div>

        {/* Brand Subtle Logo for mobile/minimal feel */}
        <div className="absolute bottom-8 text-[10px] uppercase tracking-[0.4em] text-burgundy/10 font-bold select-none pointer-events-none">
            Kayoze & Company
        </div>
      </div>
    </div>
  );
};

export default Auth;
