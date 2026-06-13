import { 
  ScanLine, 
  CreditCard, 
  BadgeDollarSign, 
  BellRing, 
  ChefHat, 
  PieChart,
  UsersRound,
  ShieldCheck,
  Award
} from "lucide-react";

const features = [
  {
    icon: ScanLine,
    title: "QR Code Ordering",
    description: "Scan table QR codes to instantly access the digital menu—no app download required.",
    color: "bg-primary",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    description: "Pay conveniently via Stripe or choose Cash on Delivery at your table.",
    color: "bg-success",
  },
  {
    icon: BadgeDollarSign,
    title: "Micro-Credit",
    description: "Low on balance? Purchase food on credit with admin-approved limits.",
    color: "bg-accent",
  },
  {
    icon: BellRing,
    title: "Live Notifications",
    description: "Get instant SMS and push alerts when your order is ready for pickup.",
    color: "bg-gold",
  },
  {
    icon: ChefHat,
    title: "Kitchen Display",
    description: "Kitchen staff see orders in real-time with status updates for faster prep.",
    color: "bg-primary",
  },
  {
    icon: PieChart,
    title: "Analytics",
    description: "Track sales, popular items, and revenue with beautiful, actionable reports.",
    color: "bg-success",
  },
  {
    icon: UsersRound,
    title: "Multi-Role Access",
    description: "Tailored dashboards for students, vendors, kitchen staff, and admins.",
    color: "bg-accent",
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    description: "End-to-end encryption with role-based access control for peace of mind.",
    color: "bg-gold",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 md:py-32 bg-secondary/50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">Powerful Features</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6 tracking-tight">
            Everything You Need for a{" "}
            <span className="gradient-text">Modern Canteen</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From ordering to payment to kitchen management—our platform handles every aspect of your canteen operations with style.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group premium-card p-7 rounded-2xl"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="font-display font-bold text-lg text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
