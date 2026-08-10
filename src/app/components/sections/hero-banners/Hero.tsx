import React from "react";
import CenteredHero from "./variants/CenteredHero";
import SplitHero from "./variants/SplitHero";

function Hero({ variant = "centered", ...props }: HeroProps) {
  switch (variant) {
    case "centered":
      return <CenteredHero {...props} />;
    case "split":
      return <SplitHero {...props} />;
    default:
      return <CenteredHero {...props} />;
  }
}

export default Hero;
