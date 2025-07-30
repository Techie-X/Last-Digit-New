
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';

const generateRandomNumbers = (count: number, max: number): number[] => {
    const numbers: number[] = [];
    for (let i = 0; i < count; i++) {
        numbers.push(Math.floor(Math.random() * (max + 1)));
    }
    return numbers;
};

export default function LuckyNumberPage() {
    const [luckyNumbers, setLuckyNumbers] = useState<number[]>([]);

    useEffect(() => {
        setLuckyNumbers(generateRandomNumbers(4, 9));
    }, []);

    const labels = ['(a)', '(b)', '(c)', '(d)'];

    return (
        <div className="flex min-h-screen w-full flex-col bg-gray-100 text-black">
            <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b">
                <Button asChild variant="ghost" className="h-10 w-10 p-0">
                    <Link href="/number-pattern">
                        <ArrowLeft className="h-6 w-6" />
                    </Link>
                </Button>
                <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
                    Lucky Number
                </h1>
                <div className="w-10" />
            </header>

            <main className="flex-1 p-4 flex flex-col items-center justify-center">
                <div className="w-full max-w-md text-center">
                    <h2 className="text-sm font-semibold mb-6">First Prize Last Digit</h2>
                    
                    <div className="grid grid-cols-4 gap-4 mb-8">
                        {luckyNumbers.map((num, index) => (
                            <div key={index} className="bg-gray-200 p-4 rounded-lg shadow-sm flex items-center justify-center">
                                <span className="text-sm font-bold">{labels[index]} {num}</span>
                            </div>
                        ))}
                    </div>

                    <p className="text-[13px] text-purple-600 font-normal">
                        Caution: This is our guess, play with your own risk!
                    </p>
                </div>
            </main>
        </div>
    );
}
