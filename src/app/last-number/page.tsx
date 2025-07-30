
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

// Function to generate mock data for the last 90 days
const generateLastNumberData = (days: number) => {
  const data = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    
    const getRandomLastNumber = () => {
        // Occasionally return an empty string
        if (Math.random() < 0.1) return '';
        return String(Math.floor(Math.random() * 10));
    }

    data.push({
      date: `${day}-${month}-${year}`,
      times: {
        '11 AM': getRandomLastNumber(),
        '12 PM': getRandomLastNumber(),
        '04 PM': getRandomLastNumber(),
        '07 PM': getRandomLastNumber(),
        '09 PM': getRandomLastNumber(),
      },
    });
  }
  return data;
};

const timeSlots = ['11 AM', '12 PM', '04 PM', '07 PM', '09 PM'];

export default function LastNumberFinderPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [lastNumberData, setLastNumberData] = useState<any[]>([]);

  useEffect(() => {
    setLastNumberData(generateLastNumberData(90));
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 1);
    setSearchQuery(value);
  };
  
  const hasMatches = lastNumberData.some(row => 
    Object.values(row.times).some(num => num.includes(searchQuery) && searchQuery)
  );
  
  return (
    <div className="flex h-screen w-full flex-col bg-white text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b">
        <Button asChild variant="ghost" className="h-10 w-10 p-0">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
          First Prize Last Number
        </h1>
        <div className="w-10" />
      </header>
      
      <main className="flex-1 p-4 flex flex-col">
        <div className="mx-auto max-w-xl w-full flex flex-col flex-1">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <Input
              type="text"
              placeholder="Search here"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full rounded-full bg-gray-100 border-gray-300 pl-10 pr-4 py-2 text-black placeholder:text-gray-500 focus:ring-orange-500"
              maxLength={1}
            />
          </div>
          
          <div className="flex-1 min-h-0">
            <ScrollArea className="h-full">
              <Card className="bg-white border rounded-md overflow-hidden" style={{borderRadius: '6px'}}>
                <Table>
                  <TableHeader>
                    <TableRow className="border-b-gray-200 hover:bg-transparent">
                      <TableHead className="w-[100px] text-white font-semibold bg-orange-600 text-center text-[13px] p-1 h-10 sticky top-0">Date</TableHead>
                      {timeSlots.map((slot) => (
                        <TableHead key={slot} className="w-[60px] text-white font-semibold bg-orange-600 text-center text-[13px] p-1 h-10 sticky top-0">{slot}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lastNumberData.map(({ date, times }) => (
                      <TableRow key={date} className="border-b-gray-200 hover:bg-gray-50">
                        <TableCell className="font-normal text-center text-[13px] p-2">{date}</TableCell>
                        {timeSlots.map(slot => {
                          const number = times[slot as keyof typeof times] || '';
                          const isHighlighted = searchQuery && number.includes(searchQuery);
                          return (
                            <TableCell key={slot} className="text-center text-[13px] p-2 font-normal">
                               <span className={`transition-all duration-300 ${isHighlighted ? 'bg-yellow-400 text-black px-2 py-1 rounded-md' : 'text-gray-800'}`}>
                                {number || '-'}
                               </span>
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </ScrollArea>
          </div>

          {searchQuery && !hasMatches && (
            <p className="text-center text-gray-500 mt-6">No results found for "{searchQuery}"</p>
          )}
        </div>
      </main>
    </div>
  );
}
