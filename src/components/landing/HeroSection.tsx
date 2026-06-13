import { Button } from "@/components/ui/button";
import { ArrowRight, ScanLine, CreditCard, Timer, Award, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-canteen.jpg";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 -z-10 food-pattern" />
      
      {/* Decorative Elements - Hidden on mobile for performance */}
      <div className="hidden sm:block absolute top-32 left-[5%] w-80 h-80 bg-primary/8 rounded-full blur-3xl animate-pulse-slow" />
      <div className="hidden sm:block absolute bottom-20 right-[10%] w-96 h-96 bg-gold/8 rounded-full blur-3xl animate-pulse-slow" />
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/3 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-gold/10 border border-primary/20 fade-in-up">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-xs sm:text-sm font-semibold text-foreground">University Smart Campus Solution</span>
              <span className="flex items-center gap-1 text-gold text-xs font-bold">
                <TrendingUp className="w-3 h-3" /> New
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight fade-in-up-delay-1">
              Cashless Canteen,{" "}
              <span className="gradient-text">Smarter</span>{" "}
              <span className="gradient-text-gold">Campus</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed fade-in-up-delay-2">
              Transform your university canteen with <span className="font-semibold text-foreground">flexible payment options</span>, 
              QR ordering, real-time tracking, and seamless vendor management—all in one powerful platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start fade-in-up-delay-3">
              <Link to="/student" className="w-full sm:w-auto">
                <Button variant="hero" size="lg" className="group w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Button>
              </Link>
              <Button variant="hero-outline" size="lg" className="w-full sm:w-auto">
                Watch Demo
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-8 pt-6 border-t border-border/50 fade-in-up-delay-3">
              <div className="flex flex-col items-center lg:items-start">
                <p className="font-display text-2xl sm:text-4xl font-extrabold text-foreground">50%</p>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">Faster Orders</p>
              </div>
              <div className="w-px h-10 sm:h-12 bg-border hidden sm:block" />
              <div className="flex flex-col items-center lg:items-start">
                <p className="font-display text-2xl sm:text-4xl font-extrabold text-foreground">Zero</p>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">Cash Hassle</p>
              </div>
              <div className="w-px h-10 sm:h-12 bg-border hidden sm:block" />
              <div className="flex flex-col items-center lg:items-start">
                <p className="font-display text-2xl sm:text-4xl font-extrabold gradient-text">24/7</p>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">Live Tracking</p>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Visual */}
          <div className="relative fade-in-up-delay-2 mt-8 lg:mt-0">
            {/* Main Image Card */}
            <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl border border-white/20">
              <img 
                src={heroImage} 
                alt="University canteen smart ordering" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 glass-card rounded-xl lg:rounded-2xl p-3 sm:p-4 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-foreground text-sm sm:text-base">Ready to Transform?</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">Join 50+ universities</p>
                </div>
                <div className="flex -space-x-2">
                  {['🎓', '🏫', '📚'].map((emoji, i) => (
                    <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-secondary flex items-center justify-center border-2 border-white text-sm sm:text-lg">
                      {emoji}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Cards - Hidden on small screens for cleaner layout */}
            <div className="hidden md:block absolute -left-6 lg:-left-12 top-1/4 premium-card rounded-2xl p-3 lg:p-4 shadow-elevated animate-float">
              <div className="flex items-center gap-2 lg:gap-3">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                  <ScanLine className="w-5 h-5 lg:w-6 lg:h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm lg:text-base">QR Scan</p>
                  <p className="text-xs text-muted-foreground">Instant menu access</p>
                </div>
              </div>
            </div>

            <div className="hidden md:block absolute -right-4 lg:-right-10 top-1/2 premium-card rounded-2xl p-3 lg:p-4 shadow-elevated animate-float-delayed">
              <div className="flex items-center gap-2 lg:gap-3">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-success flex items-center justify-center shadow-lg">
                  <CreditCard className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm lg:text-base">Quick Checkout</p>
                  <p className="text-xs text-muted-foreground">Secure & instant</p>
                </div>
              </div>
            </div>

            <div className="hidden md:block absolute left-1/4 -bottom-6 lg:-bottom-8 premium-card rounded-2xl p-3 lg:p-4 shadow-elevated animate-float-slow">
              <div className="flex items-center gap-2 lg:gap-3">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gold flex items-center justify-center shadow-lg">
                  <Timer className="w-5 h-5 lg:w-6 lg:h-6 text-gold-foreground" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm lg:text-base">Order Ready! 🎉</p>
                  <p className="text-xs text-muted-foreground">Just now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
