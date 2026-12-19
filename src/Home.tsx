import { HeroSection } from "./features/home/HeroSection";
import { LetterSection } from "./features/home/LetterSection";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <HeroSection />
      <LetterSection />
    </main>
  );
}
