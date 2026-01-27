
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

// Function to get all permutations of a string
const getPermutations = (str: string): string[] => {
  if (str.length <= 1) {
    return [str];
  }

  const chars = str.split('');
  const uniqueChars = Array.from(new Set(chars));
  const perms = new Set<string>();

  const generate = (currentPerm: string, remainingChars: string[]) => {
    if (currentPerm.length === str.length) {
      perms.add(currentPerm);
      return;
    }

    for (let i = 0; i < remainingChars.length; i++) {
      const char = remainingChars[i];
      const newRemaining = [...remainingChars.slice(0, i), ...remainingChars.slice(i + 1)];
      generate(currentPerm + char, newRemaining);
    }
  };

  generate('', chars);
  return Array.from(perms).sort();
};


export default function NumberCombinationPage() {
  const [inputValue, setInputValue] = useState('');
  const [combinations, setCombinations] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setInputValue(value);
  };

  const handleGenerateClick = () => {
    if (inputValue.length > 0 && inputValue.length <= 4) {
      const perms = getPermutations(inputValue);
      setCombinations(perms);
    } else {
      setCombinations([]);
    }
    setSubmitted(true);
  };

  return (
    <div className="flex h-screen w-full flex-col bg-white text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-[#2a3a7c] text-white">
        <Button asChild variant="ghost" className="h-10 w-10 p-0 text-white hover:bg-white/20">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
          Number Combinations
        </h1>
        <div className="w-10" />
      </header>
      
      <main className="flex-1 p-4 flex flex-col items-center">
        <div className="w-full max-w-md">
            <div className="flex flex-col items-center gap-4 my-6">
                <div className='flex items-center gap-2'>
                    <label htmlFor="number-input" className="text-gray-700">Enter Number [0 to 9999]:</label>
                    <Input
                        id="number-input"
                        type="text"
                        placeholder="0-9999"
                        value={inputValue}
                        onChange={handleInputChange}
                        className="w-24 border-gray-400 text-center bg-white text-black"
                        maxLength={4}
                    />
                </div>
                <Button onClick={handleGenerateClick} className="bg-orange-500 hover:bg-orange-600 text-white">
                    Generate
                </Button>
            </div>
            
            {submitted && (
                 <Card className="w-full">
                    <CardContent className="p-4">
                        {combinations.length > 0 ? (
                            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2 text-center">
                                {combinations.map((combo, index) => (
                                    <span key={index} className="p-1.5 bg-gray-100 rounded-md text-sm font-mono">
                                        {combo}
                                    </span>
                                ))}
                            </div>
                        ) : (
                           <p className="text-center text-gray-500">
                                {inputValue.length > 4 ? "Please enter up to 4 digits." : "No combinations found. Please enter a number."}
                           </p>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
      </main>
    </div>
  );
}
