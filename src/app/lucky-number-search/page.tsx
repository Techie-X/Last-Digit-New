
"use client";

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const GRID_SIZE = 9;

const generateRandomNumber = (digits: number): string => {
  if (digits <= 0) return '0';
  if (digits === 1) return Math.floor(Math.random() * 10).toString();
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return (Math.floor(Math.random() * (max - min + 1)) + min).toString();
};

export default function LuckyNumberSearchPage() {
  const [inputValue, setInputValue] = useState('');
  const [submittedValue, setSubmittedValue] = useState('');
  const [gridNumbers, setGridNumbers] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length <= 5) {
      setInputValue(value);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.length > 0) {
      setSubmittedValue(inputValue);
    }
  };
  
  useEffect(() => {
    if (submittedValue.length > 0) {
      const numDigits = submittedValue.length;
      const newGridNumbers = Array(GRID_SIZE * GRID_SIZE)
        .fill(null)
        .map(() => generateRandomNumber(numDigits));
      setGridNumbers(newGridNumbers);
    } else {
        setGridNumbers([]);
    }
  }, [submittedValue]);


  const getBoxClass = (index: number) => {
    const row = Math.floor(index / GRID_SIZE);
    const col = index % GRID_SIZE;
    const center = Math.floor(GRID_SIZE / 2);

    if (row === center || col === center) {
      return 'bg-yellow-300';
    }
    if (row === col || row + col === GRID_SIZE - 1) {
      return 'bg-green-300';
    }
    return 'bg-white';
  };
  
  const fontSizeClass = useMemo(() => {
    const len = submittedValue.length;
    if (len === 5) return 'text-xs';
    if (len === 4) return 'text-sm';
    if (len === 3) return 'text-base';
    if (len === 2) return 'text-lg';
    return 'text-xl';
  }, [submittedValue]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-[#2a3a7c] text-white">
        <Button asChild variant="ghost" className="h-10 w-10 p-0 text-white hover:bg-white/20">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
          Lucky Number Search
        </h1>
        <div className="w-10" />
      </header>
      
      <form onSubmit={handleSubmit}>
        <div className="p-4 flex items-center gap-4 border-b">
            <label htmlFor="search-number" className="font-bold text-black shrink-0">SEARCH</label>
            <Input
              id="search-number"
              type="text"
              placeholder="Enter 1-5 digits"
              value={inputValue}
              onChange={handleInputChange}
              className="w-full bg-white border-gray-400 text-black placeholder:text-gray-500 focus:ring-orange-500 rounded-md"
              maxLength={5}
            />
             <Button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-6">
                Search
            </Button>
        </div>
      </form>

      <main className="flex-1 p-4 overflow-y-auto">
        <div className="mx-auto max-w-xl">
          {gridNumbers.length > 0 && (
            <div className="aspect-square w-full max-w-md mx-auto">
              <div className={`grid grid-cols-9 gap-1`}>
                {gridNumbers.map((num, index) => (
                  <div
                    key={index}
                    className={cn(
                      'aspect-square flex items-center justify-center rounded-md shadow-sm',
                      getBoxClass(index)
                    )}
                  >
                    <span className={cn('font-bold text-black', fontSizeClass)}>
                      {num}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
