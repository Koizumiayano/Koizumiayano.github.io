type SectionHeadingProps = {
  title: string;
  description?: string;
};

export function SectionHeading({
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <h2 className="text-heading font-bold text-text">
        {title}
      </h2>

      <div
        aria-hidden="true"
        className="mt-3 h-1 w-12 rounded-full bg-accent"
      />

      {description && (
        <p className="mt-4 text-body text-muted">
          {description}
        </p>
      )}
    </div>
  );
}