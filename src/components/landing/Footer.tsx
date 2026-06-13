import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import logoDark from "@/assets/logo-dark.png";

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog"],
  Company: ["About Us", "Careers", "Contact", "Partners"],
  Resources: ["Documentation", "Help Center", "Blog", "Community"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 food-pattern opacity-5" />

      <div className="container mx-auto px-4 lg:px-8 py-20 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-2 space-y-8">
            {/* Logo - Use light logo with screen blend to hide background on dark footer */}
            <Link to="/" className="inline-flex items-center">
              <img 
                src={logoDark} 
                alt="UniWallet" 
                className="h-14 w-auto object-contain mix-blend-screen brightness-110"
              />
            </Link>

            <p className="text-primary-foreground/70 max-w-xs leading-relaxed">
              Transforming university canteens with smart online ordering and robust management solutions.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <a href="mailto:hello@uniwallet.edu" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span>hello@uniwallet.edu</span>
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+1 (234) 567-890</span>
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/70">
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>University Tech Hub, Campus Drive</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/70 hover:bg-gold hover:text-gold-foreground transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-bold text-primary-foreground mb-6">{category}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} UniWallet. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-primary-foreground/50 hover:text-primary-foreground transition-colors text-sm">
              Privacy
            </a>
            <a href="#" className="text-primary-foreground/50 hover:text-primary-foreground transition-colors text-sm">
              Terms
            </a>
            <a href="#" className="text-primary-foreground/50 hover:text-primary-foreground transition-colors text-sm">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
