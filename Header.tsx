import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Instagram, Linkedin, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";
import enactusLogo from "@/assets/enactus-logo.png";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Current Projects", href: "/current-projects" },
  { name: "Previous Projects", href: "/previous-projects" },
  { name: "Achievements", href: "/achievements" },
  { name: "Events", href: "/events" },
  { name: "Meet the Team", href: "/team" },
  { name: "Faculty", href: "/faculty" },
  { name: "Our Products", href: "/products" },
  { name: "Alumni Connect", href: "/alumni" },
];

const socials = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/enac.soc.mh/?hl=en" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/enactus-miranda-house-chapter/" },
  { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/@EnactusMH" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <nav className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 bg-foreground/5 rounded-lg p-1">
            <img 
              src={enactusLogo} 
              alt="Enactus Miranda House" 
              className="h-10 lg:h-12 w-auto object-contain mix-blend-lighten"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.slice(0, 6).map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "nav-link px-3 py-2 text-sm font-medium",
                  location.pathname === item.href && "active"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="relative group">
              <button className="nav-link px-3 py-2 text-sm font-medium flex items-center gap-1">
                More
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {navigation.slice(6).map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      "block px-4 py-2.5 text-sm hover:bg-secondary hover:text-primary transition-colors first:rounded-t-lg last:rounded-b-lg",
                      location.pathname === item.href && "text-primary bg-secondary"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Social Icons - Desktop */}
          <div className="hidden lg:flex items-center gap-2">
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

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-16 bg-background border-b border-border transition-all duration-300 overflow-hidden",
          mobileMenuOpen ? "max-h-[calc(100vh-4rem)] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="section-container py-4 space-y-1 max-h-[calc(100vh-6rem)] overflow-y-auto">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "block px-4 py-3 text-base font-medium rounded-lg transition-colors",
                location.pathname === item.href
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-secondary hover:text-primary"
              )}
            >
              {item.name}
            </Link>
          ))}
          <div className="flex items-center gap-3 px-4 pt-4 border-t border-border mt-4">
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
      </div>
    </header>
  );
}
