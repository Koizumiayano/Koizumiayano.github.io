type PageHeadingProps = {
  title: string;
  description?: string;
};

export function PageHeading({
  title,
  description,
}: PageHeadingProps) {
  return (
    <div className="mb-10">
      <h1 className="text-heading font-bold text-text">
        {title}
      </h1>

      {description && (
        <p className="mt-4 text-body text-muted">
          {description}
        </p>
      )}
    </div>
  );
}