import { Target, Search, DollarSign, Grid, Share2, Combine } from "lucide-react";
import { InfoCard } from "@/components/info-card";

const Header = () => (
  <header className="flex flex-col items-center justify-center pt-12 pb-8 text-center">
    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-orange-500/20">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-500">
        <Target className="h-10 w-10 text-white" />
      </div>
    </div>
    <h1 className="text-4xl font-bold tracking-wider text-white">
      LAST DIGIT
    </h1>
    <p className="text-lg text-white/80">Lottery Result Last Digit</p>
  </header>
);

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-b from-[#2a3a7c] to-[#1e2a5c]">
      <Header />
      <main className="flex-1 px-4 py-2 sm:px-6">
        <div className="mx-auto max-w-md space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <InfoCard
              icon={Search}
              title="First Prize Last Jodi Number"
              iconColor="text-pink-500"
            />
            <InfoCard
              icon={Search}
              title="First Prize Last Number"
              iconColor="text-cyan-400"
            />
          </div>
          <InfoCard
            icon={DollarSign}
            title="Lucky Number Search"
            iconColor="text-orange-500"
          />
          <div className="grid grid-cols-2 gap-4">
            <InfoCard
              icon={Grid}
              title="Number Pattern"
              iconColor="text-teal-400"
            />
            <InfoCard
              icon={Grid}
              title="Number Combination"
              iconColor="text-purple-500"
            />
          </div>
          <InfoCard
            icon={Share2}
            title="Share This App"
            iconColor="text-indigo-500"
          />
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Last Digit. All rights reserved.
      </footer>
    </div>
  );
}
