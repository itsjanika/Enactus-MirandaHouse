import pageBanner from "@/assets/page-banner.jpg";

interface HeroBannerProps {
  badge: string;
  title: string;
  highlightedWord: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function HeroBanner({ badge, title, highlightedWord, subtitle, children }: HeroBannerProps) {
  // Split title to highlight the first word by default, or use the provided highlightedWord
  const titleParts = title.split(highlightedWord);
  
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${pageBanner})` }}
      />
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-background/80" />
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          {children}
          <span className="badge-yellow mb-4">{badge}</span>
          <h1 className="heading-xl text-foreground mb-6">
            {titleParts[0]}
            <span className="text-primary">{highlightedWord}</span>
            {titleParts[1] || ""}
          </h1>
          {subtitle && (
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
          <div className="h-1 w-20 bg-primary mx-auto mt-6" />
        </div>
      </div>
    </section>
  );
}
