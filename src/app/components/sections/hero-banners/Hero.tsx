import React from "react";
import CenteredHero from "./variants/CenteredHero";

function Hero({ variant = "centered", ...props }: HeroProps) {
  switch (variant) {
    case "centered":
      return <CenteredHero {...props} />;
    default:
      return <CenteredHero {...props} />;
  }
}

export default Hero;
