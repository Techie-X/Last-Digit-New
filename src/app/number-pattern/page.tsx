
"use client";

import Link from 'next/link';
import { ArrowLeft, List, Hand, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CircularPattern } from '@/components/circular-pattern';

const NumberPatternPage = () => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f0f0f0] text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b">
        <Button asChild variant="ghost" className="h-10 w-10 p-0">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-xl font-bold text-center truncate px-2">
          Number Pattern
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
            <CircularPattern />
        </div>
      </main>

      <footer className="p-4 bg-white rounded-t-3xl shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
        <div className="mx-auto max-w-md space-y-4">
          <Link href="/jodi-finder" passHref>
             <Button className="w-full h-14 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg text-base font-semibold shadow-lg">
                <List className="mr-2 h-6 w-6" />
                Show First Prize Last Number Full List
            </Button>
          </Link>
          <Link href="/lucky-number-search" passHref>
             <Button variant="outline" className="w-full h-14 bg-white border-2 border-teal-300 text-black rounded-lg text-base font-semibold shadow-lg hover:bg-teal-50">
                <Hand className="mr-2 h-6 w-6 text-teal-400" />
                Click Here To Know The Lucky Number
            </Button>
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default NumberPatternPage;
