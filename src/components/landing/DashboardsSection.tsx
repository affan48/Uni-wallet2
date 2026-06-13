import { Button } from "@/components/ui/button";
import { 
  Smartphone, 
  Monitor, 
  ChefHat, 
  Settings,
  ArrowRight,
  Sparkles 
} from "lucide-react";
import { Link } from "react-router-dom";

const dashboards = [
  {
    icon: Smartphone,
    title: "Student Mobile App",
    description: "Browse menus, place orders, choose your payment method, and track order status—all from your smartphone.",
    features: ["QR Menu Scanning", "Card & COD Payments", "Order Tracking", "Order History"],
    gradient: "from-accent to-warning",
    path: "/student",
  },
  {
    icon: Monitor,
    title: "Vendor Dashboard",
    description: "Counter-side web interface for receiving orders, managing payments, generating bills, and processing transactions.",
    features: ["Order Management", "Payment Processing", "Bill Generation", "Sales Overview"],
    gradient: "from-success to-accent",
    path: "/vendor",
  },
  {
    icon: ChefHat,
    title: "Kitchen Display",
    description: "Real-time order display for kitchen staff with status updates, preparation tracking, and ready notifications.",
    features: ["Live Order Queue", "Status Updates", "Ready Notifications", "Priority Handling"],
    gradient: "from-primary to-success",
    path: "/kitchen",
  },
  {
    icon: Settings,
    title: "Admin Panel",
    description: "Complete control over users, menu items, prices, analytics, reports, and system configuration.",
    features: ["User Management", "Menu Control", "Analytics", "Revenue Reports"],
    gradient: "from-gold to-accent",
    path: "/admin",
  },
];

const DashboardsSection = () => {
  return (
    <section id="dashboards" className="py-24 md:py-32 bg-secondary/40 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/10 border border-accent/20 mb-8">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-foreground">Multi-Platform</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6 tracking-tight">
            Four Dashboards,{" "}
            <span className="gradient-text">One Ecosystem</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Tailored interfaces for every stakeholder—students, vendors, kitchen staff, and administrators.
          </p>
        </div>

        {/* Dashboards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {dashboards.map((dashboard) => (
            <div
              key={dashboard.title}
              className="group relative rounded-3xl bg-card border border-border/50 shadow-card hover:shadow-elevated transition-all duration-500 overflow-hidden"
            >
              {/* Hover Gradient Overlay */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br ${dashboard.gradient}`} />
              
              <div className="relative z-10 p-8 lg:p-10">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${dashboard.gradient} flex items-center justify-center mb-8 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                  <dashboard.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-2xl text-foreground mb-4">
                  {dashboard.title}
                </h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {dashboard.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {dashboard.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm font-medium border border-border/50"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Link to={`/login?role=${dashboard.path.replace('/', '')}`}>
                  <Button variant="ghost" className="group/btn p-0 h-auto text-gold hover:text-gold font-semibold">
                    Open Dashboard
                    <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-2 transition-transform duration-300" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DashboardsSection;
