
"use client";

import Link from 'next/link';
import { ArrowLeft, List, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CircularPattern } from '@/components/circular-pattern';

const NumberPatternPage = () => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f0f0f0] text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-[#2a3a7c] text-white">
        <Button asChild variant="ghost" className="h-10 w-10 p-0 text-white hover:bg-white/20">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-xl font-bold text-center truncate px-2">
          Number Pattern
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col items-center justify-start p-4">
        <div className="w-full max-w-md my-10">
            <CircularPattern />
        </div>
        
        <div className="w-full max-w-md space-y-4">
            <Link href="/last-number">
              <Card className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center mr-4">
                    <List className="h-6 w-6 text-white" />
                  </div>
                  <span className="font-medium text-[13px] text-gray-800">Show First Prize Last Number Full List</span>
                </div>
              </Card>
            </Link>
            <Link href="/lucky-number">
              <Card className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center mr-4">
                    <Youtube className="h-6 w-6 text-white" />
                  </div>
                  <span className="font-medium text-[13px] text-gray-800">Click Here To Know The Lucky Number</span>
                </div>
              </Card>
            </Link>
          </div>
      </main>
    </div>
  );
};

export default NumberPatternPage;
