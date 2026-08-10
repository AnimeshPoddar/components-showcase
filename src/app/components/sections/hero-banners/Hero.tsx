import React from "react";
import CenteredHero from "./variants/CenteredHero";
import SplitHero from "./variants/SplitHero";
import ImageHero from "./variants/ImageHero";

function Hero({ variant = "image", ...props }: HeroProps) {
  switch (variant) {
    case "centered":
      return <CenteredHero {...props} />;
    case "split":
      return <SplitHero {...props} />;
    case "image":
      return <ImageHero {...props} />;
    default:
      return <CenteredHero {...props} />;
  }
}

export default Hero;
