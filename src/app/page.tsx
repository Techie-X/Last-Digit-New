
"use client";

import Link from "next/link";
import { Search, DollarSign, Grid, Share2, BarChart } from "lucide-react";
import { InfoCard } from "@/components/info-card";

const Header = () => (
  <header className="flex flex-col items-center justify-center pt-12 pb-8 text-center">
    <div className="mb-4">
    <svg
        width="80"
        height="80"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="48" fill="#FF6A00" />
        <path
          d="M50 25 C50 25 65 40 65 55 C65 70 50 85 50 85 C50 85 35 70 35 55 C35 40 50 25 50 25 Z"
          fill="white"
        />
        <circle cx="50" cy="50" r="25" stroke="white" strokeWidth="2" fill="none" />
        <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="2" fill="none" />
        <line x1="50" y1="5" x2="50" y2="95" stroke="white" strokeWidth="2" />
        <line x1="5" y1="50" x2="95" y2="50" stroke="white" strokeWidth="2" />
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
            <Link href="/jodi-finder" className="mb-4">
              <InfoCard
                icon={Search}
                title="First Prize Last Jodi Number"
                iconBgColor="bg-pink-500"
              />
            </Link>
            <Link href="/last-number" className="mb-4">
              <InfoCard
                icon={Search}
                title="First Prize Last Number"
                iconBgColor="bg-cyan-400"
              />
            </Link>
          </div>
          <Link href="/lucky-number-search">
            <InfoCard
              icon={DollarSign}
              title="Lucky Number Search"
              iconBgColor="bg-orange-500"
            />
          </Link>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/number-pattern" className="flex">
              <InfoCard
                icon={BarChart}
                title="Number Pattern"
                iconBgColor="bg-teal-400"
                className="flex-1"
              />
            </Link>
            <Link href="/number-combination" className="flex">
                <InfoCard
                  icon={Grid}
                  title="Number Combination"
                  iconBgColor="bg-purple-500"
                  className="flex-1"
                />
            </Link>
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
