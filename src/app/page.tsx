"use client";

import { Search, DollarSign, Grid, Share2 } from "lucide-react";
import { InfoCard } from "@/components/info-card";

const Header = () => (
  <header className="flex flex-col items-center justify-center pt-12 pb-8 text-center">
    <div className="mb-4 bg-orange-500 rounded-full p-2">
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 35C50 35 60 55 60 65C60 72.76 55.76 79 50 79C44.24 79 40 72.76 40 65C40 55 50 35 50 35Z"
          fill="white"
        />
        <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="2" fill="none" />
        <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="2" fill="none" />
        <line x1="10" y1="50" x2="90" y2="50" stroke="white" strokeWidth="2" />
        <line x1="50" y1="10" x2="50" y2="90" stroke="white" strokeWidth="2" />
      </svg>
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
              iconBgColor="bg-pink-500"
            />
            <InfoCard
              icon={Search}
              title="First Prize Last Number"
              iconBgColor="bg-cyan-400"
            />
          </div>
          <InfoCard
            icon={DollarSign}
            title="Lucky Number Search"
            iconBgColor="bg-orange-500"
          />
          <div className="grid grid-cols-2 gap-4">
            <InfoCard
              icon={Grid}
              title="Number Pattern"
              iconBgColor="bg-teal-400"
            />
            <InfoCard
              icon={Grid}
              title="Number Combination"
              iconBgColor="bg-purple-500"
            />
          </div>
          <InfoCard
            icon={Share2}
            title="Share This App"
            iconBgColor="bg-indigo-500"
          />
        </div>
      </main>
    </div>
  );
}
