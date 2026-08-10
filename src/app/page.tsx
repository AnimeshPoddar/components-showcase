import Image from "next/image";
import Hero from "./components/sections/hero-banners/Hero";

export default function Home() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow="Modern UI"
        title="Build beautiful interfaces faster"
        description="A collection of reusable UI blocks built with React and Tailwind CSS."
        primaryAction={{
          label: "Get Started",
          href: "#",
        }}
        secondaryAction={{
          label: "View Components",
          href: "#components",
        }}
      />
    </>
  );
}
