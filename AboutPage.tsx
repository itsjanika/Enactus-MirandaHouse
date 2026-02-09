import { Instagram, Linkedin, Youtube, Mail, MapPin } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { HeroBanner } from "@/components/HeroBanner";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { aboutContent, socialLinks } from "@/data/content";

const socials = [
  { name: "Instagram", icon: Instagram, href: socialLinks.instagram },
  { name: "LinkedIn", icon: Linkedin, href: socialLinks.linkedin },
  { name: "YouTube", icon: Youtube, href: socialLinks.youtube },
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroBanner
        badge="About Us"
        title="Who Are We?"
        highlightedWord="Who"
      />

      {/* About Content */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg prose-invert mx-auto">
              {aboutContent.whoWeAre.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-muted-foreground text-lg leading-relaxed mb-6 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 p-8 bg-card rounded-xl border border-border">
              {[
                { value: "1975", label: "Founded" },
                { value: "36+", label: "Countries" },
                { value: "72K+", label: "Members Worldwide" },
                { value: "1,700+", label: "Universities" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="font-display text-3xl lg:text-4xl text-primary mb-1">{stat.value}</p>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 lg:py-28 bg-card border-y border-border">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading 
              title="Our Mission"
              subtitle="Transforming communities through sustainable entrepreneurship"
            />
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  icon: "🌱",
                  title: "Sustainability",
                  description: "Creating eco-friendly solutions that reduce environmental impact"
                },
                {
                  icon: "💡",
                  title: "Innovation",
                  description: "Developing creative approaches to solve pressing challenges"
                },
                {
                  icon: "🤝",
                  title: "Empowerment",
                  description: "Uplifting marginalized communities through economic opportunities"
                },
              ].map((item, index) => (
                <div key={index} className="bg-background p-6 rounded-xl border border-border hover:border-primary transition-colors">
                  <span className="text-4xl mb-4 block">{item.icon}</span>
                  <h3 className="font-display text-xl text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <SectionHeading 
                title="Connect With Us"
                centered={false}
              />

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground">Email</h3>
                    <a href={`mailto:${socialLinks.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                      {socialLinks.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground">Address</h3>
                    <p className="text-muted-foreground">
                      Miranda House, University of Delhi<br />
                      Delhi - 110007, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-muted-foreground text-sm">Follow us:</span>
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

            {/* Contact Form */}
            <div className="bg-card p-8 rounded-xl border border-border">
              <h3 className="font-display text-2xl text-foreground mb-6">Send us a message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
