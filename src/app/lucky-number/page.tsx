
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';

// Simple pseudo-random number generator that uses a seed
const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

const generateDailyNumbers = (count: number, max: number): number[] => {
    const numbers = new Set<number>();
    // Create a seed from the current date (year, month, day)
    const date = new Date();
    const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();

    let currentSeed = seed;
    let attempts = 0;
    while (numbers.size < count && attempts < 100) { // Safety break
        const randomValue = seededRandom(currentSeed);
        const newNumber = Math.floor(randomValue * (max + 1));
        numbers.add(newNumber);
        currentSeed++;
        attempts++;
    }
    return Array.from(numbers);
};


export default function LuckyNumberPage() {
    const [luckyNumbers, setLuckyNumbers] = useState<number[]>([]);

    useEffect(() => {
        setLuckyNumbers(generateDailyNumbers(4, 9));
    }, []);

    const labels = ['(a)', '(b)', '(c)', '(d)'];

    return (
        <div className="flex min-h-screen w-full flex-col bg-gray-100 text-black">
            <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-[#2a3a7c] text-white">
                <Button asChild variant="ghost" className="h-10 w-10 p-0 text-white hover:bg-white/20">
                    <Link href="/number-pattern">
                        <ArrowLeft className="h-6 w-6" />
                    </Link>
                </Button>
                <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
                    Lucky Number
                </h1>
                <div className="w-10" />
            </header>

            <main className="flex-1 py-4 px-4 flex flex-col items-center justify-center">
                <div className="w-full max-w-md text-center">
                    <h2 className="text-xl font-medium mb-6">First Prize Last Digit</h2>
                    
                    <div className="grid grid-cols-4 gap-4 mb-8">
                        {luckyNumbers.map((num, index) => (
                            <div key={index} className="bg-orange-500 text-white p-4 rounded-lg shadow-sm flex items-center justify-center">
                                <span className="text-sm font-bold">{labels[index]} {num}</span>
                            </div>
                        ))}
                    </div>

                    <p className="text-[13px] text-black font-normal">
                        Caution: This is our guess, play with your own risk!
                    </p>
                </div>
            </main>
        </div>
    );
}
