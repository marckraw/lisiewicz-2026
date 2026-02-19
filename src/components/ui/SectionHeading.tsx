interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center" : ""}`}>
      {label && (
        <span className="mb-3 inline-block font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          {label}
        </span>
      )}
      <h2
        className={`font-serif text-3xl font-bold md:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-lg ${
            light ? "text-white/70" : "text-foreground-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
