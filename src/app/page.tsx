import { Award, BarChart3, Combine, Lightbulb, Sparkles, Target } from "lucide-react";
import { FeatureCard } from "@/components/feature-card";
import { LuckyNumberGenerator } from "@/components/lucky-number-generator";
import { PatternAnalysis } from "@/components/pattern-analysis";
import { ShareButton } from "@/components/share-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Header = () => (
  <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/80 px-4 py-2 backdrop-blur-sm md:px-8">
    <div className="flex items-center gap-2">
      <Sparkles className="h-7 w-7 text-primary" />
      <h1 className="font-headline text-2xl font-bold text-foreground">
        Lucky Sevens
      </h1>
    </div>
    <ShareButton />
  </header>
);

const ResultDisplayCard = () => (
  <FeatureCard
    icon={Award}
    title="Today's Result"
    description="The last digit of today's 1st prize."
    className="bg-gradient-to-br from-primary/20 to-card"
  >
    <div className="flex items-center justify-center">
      <div className="flex h-32 w-32 items-center justify-center rounded-full border-8 border-primary bg-background shadow-inner">
        <span
          className="bg-gradient-to-br from-primary to-orange-400 bg-clip-text font-headline text-7xl font-bold text-transparent"
        >
          7
        </span>
      </div>
    </div>
  </FeatureCard>
);

const JodiFinderCard = () => (
  <FeatureCard
    icon={Combine}
    title="Jodi Number Finder"
    description="Find 1st prize last Jodi number."
  >
    <form className="flex space-x-2">
      <Input type="number" placeholder="Enter Jodi (e.g., 42)" />
      <Button type="submit" className="active:scale-95">Find</Button>
    </form>
  </FeatureCard>
);

const LastNumberFinderCard = () => (
  <FeatureCard
    icon={Target}
    title="Last Number Finder"
    description="Find last number of 1st prize."
  >
    <form className="flex space-x-2">
      <Input type="number" placeholder="Enter last digit (e.g., 7)" />
      <Button type="submit" className="active:scale-95">Find</Button>
    </form>
  </FeatureCard>
);

const CombinationToolCard = () => (
  <FeatureCard
    icon={Lightbulb}
    title="Number Combination Tool"
    description="Get suggestions for number combinations."
  >
    <div className="text-center">
      <p className="mb-4 text-sm text-muted-foreground">Select criteria to get suggestions.</p>
      <Button className="active:scale-95">Suggest Combinations</Button>
    </div>
  </FeatureCard>
);

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={Sparkles}
            title="Lucky Number Generator"
            description="Let AI generate your personal lucky numbers."
            className="md:col-span-2 lg:col-span-2"
            cardContentClassName="pt-6"
          >
            <LuckyNumberGenerator />
          </FeatureCard>
          
          <ResultDisplayCard />

          <FeatureCard
            icon={BarChart3}
            title="Number Pattern Analysis"
            description="Potential patterns in historical numbers."
            className="md:col-span-2 lg:col-span-3"
          >
            <PatternAnalysis />
          </FeatureCard>

          <JodiFinderCard />
          <LastNumberFinderCard />
          <CombinationToolCard />
        </div>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Lucky Sevens. All rights reserved.
      </footer>
    </div>
  );
}
