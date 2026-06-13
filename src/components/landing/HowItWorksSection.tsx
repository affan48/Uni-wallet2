import { ScanLine, ShoppingBasket, CreditCard, BellRing, Award, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ScanLine,
    title: "Scan QR Code",
    description: "Scan the QR code on your table to instantly open the digital menu on your smartphone.",
    color: "from-primary to-primary/80",
    bgColor: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    number: "02",
    icon: ShoppingBasket,
    title: "Select & Order",
    description: "Browse categories, select items, customize quantities, and add everything to your cart.",
    color: "from-success to-success/80",
    bgColor: "bg-success/10",
    iconColor: "text-success",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Choose Payment Method",
    description: "Pay securely via Stripe or choose Cash on Delivery at your table.",
    color: "from-accent to-accent/80",
    bgColor: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    number: "04",
    icon: BellRing,
    title: "Get Notified",
    description: "Receive real-time updates via SMS and get notified the moment your order is ready.",
    color: "from-gold to-gold/80",
    bgColor: "bg-gold/10",
    iconColor: "text-gold",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">Simple Process</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6 tracking-tight">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A seamless experience from scanning to eating—completed in just four simple steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-20 left-[15%] right-[15%] h-1.5">
            <div className="w-full h-full bg-gradient-to-r from-primary via-success via-accent to-gold rounded-full opacity-30" />
            <div className="absolute top-0 left-0 h-full w-1/4 bg-gradient-to-r from-primary to-success rounded-full animate-pulse" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative group"
              >
                {/* Card */}
                <div className="relative bg-card rounded-3xl p-8 border border-border/50 shadow-card hover:shadow-elevated transition-all duration-500 group-hover:-translate-y-2">
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -right-2 w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-gold flex items-center justify-center shadow-lg">
                    <span className="font-display font-bold text-sm text-white">{step.number}</span>
                  </div>

                  {/* Icon Container */}
                  <div className="mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                      <step.icon className="w-9 h-9 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Hover Arrow */}
                  <div className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-semibold">Learn more</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Arrow between cards - Mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-6">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-0.5 h-6 bg-gradient-to-b from-border to-primary/50 rounded-full" />
                      <div className="w-3 h-3 rounded-full bg-primary/30 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-card border border-border/50 shadow-card">
            <div className="flex -space-x-2">
              {['bg-primary', 'bg-success', 'bg-accent', 'bg-gold'].map((color, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-card flex items-center justify-center`}>
                  <span className="text-xs text-white font-bold">{i + 1}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-semibold">4 simple steps</span> to a better canteen experience
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;