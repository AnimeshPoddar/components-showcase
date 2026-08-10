type HeroVariants = "centered" | "split" | "image" | "gradient" | "minimal";

type HeroAction = {
  label: string;
  href: string;
};

type HeroProps = {
  variant?: HeroVariants;
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  image?: {
    src: string;
    alt: string;
  };
};
