import Image from "next/image";
import React from "react";

const SplitHero = ({
  eyebrow,
  description,
  title,
  primaryAction,
  secondaryAction,
  image,
}: HeroProps) => {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Content */}
        <div className="max-w-xl">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </p>
          )}

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {description && (
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {description}
            </p>
          )}
          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              {primaryAction && (
                <a
                  href={primaryAction.href}
                  className="rounded-lg bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                  {primaryAction.label}
                </a>
              )}

              {secondaryAction && (
                <a
                  href={secondaryAction.href}
                  className="rounded-lg border border-border px-6 py-3 text-center text-sm font-medium text-foreground transition hover:bg-muted"
                >
                  {secondaryAction.label}
                </a>
              )}
            </div>
          )}
        </div>
        {/* Visual */}
        <div className="relative overflow-hidden rounded-2xl border border-border bg-muted">
          {image ? (
            <Image
              src={image?.src}
              alt={image?.alt}
              width={800}
              height={600}
              className="h-auto w-auto object-cover"
            />
          ) : (
            <div className="flex aspect-4/3 items-center justify-center">
              <span className="text-sm text-muted-foreground">
                Image goes here
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SplitHero;
