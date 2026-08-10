const CenteredHero = ({
  eyebrow,
  description,
  title,
  primaryAction,
  secondaryAction,
}: HeroProps) => {
  return (
    <section className="flex min-h-150  items-center justify-center px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        {eyebrow && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            {description}
          </p>
        )}

        {(primaryAction || secondaryAction) && (
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {primaryAction && (
              <a
                href={primaryAction.href}
                className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                {primaryAction.label}
              </a>
            )}

            {secondaryAction && (
              <a
                href={secondaryAction.href}
                className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                {secondaryAction.label}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CenteredHero;
