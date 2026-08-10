import Image from "next/image";
import React from "react";

const ImageHero = ({
  eyebrow,
  description,
  title,
  primaryAction,
  secondaryAction,
  image,
}: HeroProps) => {
  return (
    <section className="min-h-150 relative isolate overflow-hidden">
      {image && (
        <Image
          className="object-cover"
          src={image.src}
          alt={image.alt}
          fill
          priority
        />
      )}
      {/* Overlay */}
      <div className="absolute inset-0 z-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex min-h-150 items-center justify-center px-6 py-24">
        <div className="max-w-3xl text-center text-white">
          {eyebrow && (
            <div className=" mb-4 text-sm font-semibold uppercase tracking-wide text-white/80">
              {eyebrow}
            </div>
          )}

          <div className="text-4xl  font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </div>

          {description && (
            <p className="mt-6 max-w-2xl text-white/80 mx-auto leading-8 text-lg">
              {description}
            </p>
          )}

          {(primaryAction || secondaryAction) && (
            <div className="flex mt-8 flex-col gap-4 justify-center sm:flex-row">
              {primaryAction && (
                <a
                  href={primaryAction.href}
                  className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
                >
                  {primaryAction.label}
                </a>
              )}
              {secondaryAction && (
                <a
                  href={secondaryAction.href}
                  className="rounded-lg border border-white/40 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  {secondaryAction.label}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ImageHero;
