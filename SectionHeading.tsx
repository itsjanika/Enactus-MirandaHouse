interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({ title, subtitle, centered = true, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${centered ? "text-center" : ""} ${className}`}>
      <h2 className="heading-lg text-foreground mb-4">
        {title.split(" ").map((word, i) => (
          <span key={i}>
            {i === 0 ? <span className="text-primary">{word}</span> : ` ${word}`}
          </span>
        ))}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={`mt-4 h-1 w-20 bg-primary ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}
