
"use client";

import { useState } from 'react';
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

// Mock data for demonstration purposes
const jodiData = [
  { date: '15-07-24', times: { '11 AM': '45', '12 PM': '82', '04 PM': '19', '07 PM': '67', '09 PM': '33' } },
  { date: '14-07-24', times: { '11 AM': '23', '12 PM': '55', '04 PM': '', '07 PM': '91', '09 PM': '07' } },
  { date: '13-07-24', times: { '11 AM': '78', '12 PM': '42', '04 PM': '33', '07 PM': '60', '09 PM': '15' } },
  { date: '12-07-24', times: { '11 AM': '99', '12 PM': '10', '04 PM': '45', '07 PM': '', '09 PM': '88' } },
  { date: '11-07-24', times: { '11 AM': '05', '12 PM': '67', '04 PM': '73', '07 PM': '29', '09 PM': '51' } },
];

const timeSlots = ['11 AM', '12 PM', '04 PM', '07 PM', '09 PM'];

export default function JodiFinderPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 2);
    setSearchQuery(value);
  };

  const hasMatches = jodiData.some(row => 
    Object.values(row.times).some(num => num.includes(searchQuery) && searchQuery)
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-b from-[#2a3a7c] to-[#1e2a5c] text-white">
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-[#2a3a7c]/80 backdrop-blur-sm">
        <Button asChild variant="ghost" className="h-10 w-10 p-0">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
          First Prize Last Jodi Number
        </h1>
        <div className="w-10" />
      </header>
      
      <main className="flex-1 p-4">
        <div className="mx-auto max-w-2xl">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search here"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full rounded-full bg-white/10 border-white/20 pl-10 pr-4 py-2 text-white placeholder:text-gray-300 focus:ring-orange-500"
              maxLength={2}
            />
          </div>

          <Card className="bg-white/5 border-none">
            <Table>
              <TableHeader>
                <TableRow className="border-b-white/20 hover:bg-transparent">
                  <TableHead className="w-[100px] text-white font-bold bg-orange-600 text-center rounded-tl-lg">Date</TableHead>
                  {timeSlots.map((slot, index) => (
                    <TableHead key={slot} className={`text-white font-bold bg-orange-600 text-center ${index === timeSlots.length - 1 ? 'rounded-tr-lg' : ''}`}>{slot}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {jodiData.map(({ date, times }) => (
                  <TableRow key={date} className="border-b-white/20 hover:bg-white/10">
                    <TableCell className="font-medium text-center">{date}</TableCell>
                    {timeSlots.map(slot => {
                      const number = times[slot as keyof typeof times] || '';
                      const isHighlighted = searchQuery && number.includes(searchQuery);
                      return (
                        <TableCell key={slot} className="text-center">
                           <span className={`transition-all duration-300 font-bold text-lg ${isHighlighted ? 'bg-yellow-400 text-black px-2 py-1 rounded-md' : ''}`}>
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
          
          {searchQuery && !hasMatches && (
            <p className="text-center text-gray-300 mt-6">No results found for "{searchQuery}"</p>
          )}
        </div>
      </main>
    </div>
  );
}
