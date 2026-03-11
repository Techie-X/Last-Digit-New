
"use client";

import Link from "next/link";
import { Search, DollarSign, Grid, Share2, BarChart } from "lucide-react";
import { InfoCard } from "@/components/info-card";
import { useToast } from "@/hooks/use-toast";

const Header = () => (
  <header className="flex flex-col items-center justify-center pt-8 pb-2 text-center">
    <div className="mb-4">
    <svg
        width="60"
        height="60"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="48" fill="#FF6A00" />
        <circle cx="50" cy="50" r="8" fill="white" />
        <circle cx="50" cy="50" r="25" stroke="white" strokeWidth="2" fill="none" />
        <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="2" fill="none" />
        <line x1="50" y1="5" x2="50" y2="95" stroke="white" strokeWidth="2" />
        <line x1="5" y1="50" x2="95" y2="50" stroke="white" strokeWidth="2" />
      </svg>
    </div>
    <h1 className="text-[32px] font-bold tracking-wider text-white">
      LAST DIGIT
    </h1>
    <p className="bg-white text-black text-sm font-bold px-3 py-1 rounded-[5px] mt-2 shadow-md">
      Lottery Last Digit Today
    </p>
  </header>
);

export default function Home() {
  const { toast } = useToast();

  const handleShare = async () => {
    const shareData = {
      title: 'LAST DIGIT App',
      text: 'Check out the LAST DIGIT app for lottery results!',
      url: 'https://play.google.com/store/apps/details?id=jp.lastdigit.com'
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        toast({
          title: "Link Copied!",
          description: "The app link has been copied to your clipboard.",
        });
      } else {
        alert('Sharing is not supported on this browser.');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      toast({
        title: "Error",
        description: "Could not share the app.",
        variant: "destructive",
      });
    }
  };


  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-b from-[#2a3a7c] to-[#1e2a5c] pt-10 md:pt-0">
      <Header />
      <main className="flex-1 px-4 py-2 sm:px-6">
        <div className="mx-auto max-w-md space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Link href="/jodi-finder" className="mb-4">
              <InfoCard
                icon={Search}
                title={<>First Prize Last Jodi<br />Number</>}
                iconBgColor="bg-pink-500"
              />
            </Link>
            <Link href="/last-number" className="mb-4">
              <InfoCard
                icon={Search}
                title={<>First Prize Last<br />Number</>}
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
          <div onClick={handleShare} className="cursor-pointer">
            <InfoCard
              icon={Share2}
              title="Share This App"
              iconBgColor="bg-indigo-500"
              className="share-card"
            />
          </div>
          <div className="bg-white p-4 rounded-lg text-center mt-4 shadow-lg">
            <h3 className="text-sm font-bold text-slate-800 mb-2">DISCLAIMER</h3>
            <p className="text-xs text-slate-600">
              This is not an official lottery result app. This app does not offer or promote any form of lottery betting or gambling. It is meant for informational purposes only.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
