
"use client";

import Link from 'next/link';
import { ArrowLeft, List, Youtube } from 'lucide-react';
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
             <Card asChild className="cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex items-center p-4 rounded-lg shadow-md bg-white">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 mr-4">
                      <List className="h-6 w-6 text-purple-600" />
                    </div>
                    <span className="font-semibold text-black">Show First Prize Last Number Full List</span>
                </div>
             </Card>
          </Link>
          <Link href="/lucky-number-search" passHref>
            <Card asChild className="cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex items-center p-4 rounded-lg shadow-md bg-white">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 mr-4">
                      <Youtube className="h-6 w-6 text-red-600" />
                    </div>
                    <span className="font-normal text-black">View this ad to know the Lucky Number</span>
                </div>
            </Card>
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default NumberPatternPage;
