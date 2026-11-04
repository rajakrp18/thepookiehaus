import { Hero } from "@/components/home/Hero";
import { CategoryPills } from "@/components/home/CategoryPills";
import { Bestsellers } from "@/components/home/Bestsellers";
import { ValueProps } from "@/components/home/ValueProps";
import { BrandStory } from "@/components/home/BrandStory";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramFeed } from "@/components/home/InstagramFeed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryPills />
      <Bestsellers />
      <ValueProps />
      <BrandStory />
      <Testimonials />
      <InstagramFeed />
    </>
  );
}
