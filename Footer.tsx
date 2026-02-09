import { Link } from "react-router-dom";
import { Instagram, Linkedin, Youtube, Mail, MapPin } from "lucide-react";
import enactusLogo from "@/assets/enactus-logo.png";

const socials = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/enac.soc.mh/?hl=en" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/enactus-miranda-house-chapter/" },
  { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/@EnactusMH" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Current Projects", href: "/current-projects" },
  { name: "Achievements", href: "/achievements" },
  { name: "Events", href: "/events" },
];

const moreLinks = [
  { name: "Meet the Team", href: "/team" },
  { name: "Faculty", href: "/faculty" },
  { name: "Our Products", href: "/products" },
  { name: "Alumni Connect", href: "/alumni" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img 
                src={enactusLogo} 
                alt="Enactus Miranda House" 
                className="h-12 w-auto object-contain"
              />
              <div>
                <p className="font-display text-xl text-foreground">ENACTUS</p>
                <p className="text-xs text-muted-foreground -mt-1">Miranda House</p>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Empowering the next generation of leaders to create positive change through entrepreneurial action.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-display text-lg text-foreground mb-4">Explore</h3>
            <ul className="space-y-2">
              {moreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:enactus@mirandahouse.ac.in"
                  className="flex items-start gap-3 text-muted-foreground hover:text-primary text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>enactus@mirandahouse.ac.in</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Miranda House, University of Delhi, Delhi - 110007</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Enactus Miranda House. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Made with <span className="text-primary">♥</span> by the Enactus MH Team
          </p>
        </div>
      </div>
    </footer>
  );
}
