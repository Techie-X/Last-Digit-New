
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, ChevronLeft, ChevronRight } from 'lucide-react';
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
const lastNumberData = [
    { date: '15-07-24', times: { '11 AM': '4', '12 PM': '8', '04 PM': '1', '07 PM': '6', '09 PM': '3' } },
    { date: '14-07-24', times: { '11 AM': '2', '12 PM': '5', '04 PM': '', '07 PM': '9', '09 PM': '0' } },
    { date: '13-07-24', times: { '11 AM': '7', '12 PM': '4', '04 PM': '3', '07 PM': '6', '09 PM': '1' } },
    { date: '12-07-24', times: { '11 AM': '9', '12 PM': '1', '04 PM': '4', '07 PM': '', '09 PM': '8' } },
    { date: '11-07-24', times: { '11 AM': '0', '12 PM': '6', '04 PM': '7', '07 PM': '2', '09 PM': '5' } },
    { date: '10-07-24', times: { '11 AM': '1', '12 PM': '2', '04 PM': '3', '07 PM': '4', '09 PM': '5' } },
    { date: '09-07-24', times: { '11 AM': '6', '12 PM': '7', '04 PM': '8', '07 PM': '', '09 PM': '9' } },
    { date: '08-07-24', times: { '11 AM': '0', '12 PM': '1', '04 PM': '2', '07 PM': '3', '09 PM': '4' } },
    { date: '07-07-24', times: { '11 AM': '5', '12 PM': '6', '04 PM': '7', '07 PM': '8', '09 PM': '9' } },
    { date: '06-07-24', times: { '11 AM': '0', '12 PM': '2', '04 PM': '4', '07 PM': '6', '09 PM': '8' } },
    { date: '05-07-24', times: { '11 AM': '1', '12 PM': '3', '04 PM': '5', '07 PM': '7', '09 PM': '9' } },
    { date: '04-07-24', times: { '11 AM': '2', '12 PM': '4', '04 PM': '', '07 PM': '6', '09 PM': '8' } },
    { date: '03-07-24', times: { '11 AM': '3', '12 PM': '5', '04 PM': '7', '07 PM': '9', '09 PM': '1' } },
    { date: '02-07-24', times: { '11 AM': '4', '12 PM': '6', '04 PM': '8', '07 PM': '', '09 PM': '0' } },
    { date: '01-07-24', times: { '11 AM': '5', '12 PM': '7', '04 PM': '9', '07 PM': '1', '09 PM': '2' } },
    { date: '30-06-24', times: { '11 AM': '6', '12 PM': '8', '04 PM': '0', '07 PM': '2', '09 PM': '3' } },
    { date: '29-06-24', times: { '11 AM': '7', '12 PM': '9', '04 PM': '1', '07 PM': '3', '09 PM': '4' } },
    { date: '28-06-24', times: { '11 AM': '8', '12 PM': '0', '04 PM': '', '07 PM': '2', '09 PM': '5' } },
    { date: '27-06-24', times: { '11 AM': '9', '12 PM': '1', '04 PM': '3', '07 PM': '4', '09 PM': '6' } },
    { date: '26-06-24', times: { '11 AM': '0', '12 PM': '2', '04 PM': '4', '07 PM': '5', '09 PM': '7' } },
];

const timeSlots = ['11 AM', '12 PM', '04 PM', '07 PM', '09 PM'];
const ITEMS_PER_PAGE = 15;

export default function LastNumberFinderPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 1);
    setSearchQuery(value);
  };
  
  const pageCount = Math.ceil(lastNumberData.length / ITEMS_PER_PAGE);
  const paginatedData = lastNumberData.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  );
  
  const hasMatches = paginatedData.some(row => 
    Object.values(row.times).some(num => num.includes(searchQuery) && searchQuery)
  );
  
  const goToPreviousPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => (prev < pageCount - 1 ? prev + 1 : prev));
  };


  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-black">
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
      
      <main className="flex-1 p-4">
        <div className="mx-auto max-w-xl">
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

          <Card className="bg-white border rounded-md overflow-hidden mx-auto" style={{borderRadius: '6px'}}>
            <Table>
              <TableHeader>
                <TableRow className="border-b-gray-200 hover:bg-transparent">
                  <TableHead className="w-[100px] text-white font-semibold bg-orange-600 text-center text-[13px] p-1 h-10">Date</TableHead>
                  {timeSlots.map((slot) => (
                    <TableHead key={slot} className="text-white font-semibold bg-orange-600 text-center text-[13px] p-1 h-10">{slot}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map(({ date, times }) => (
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
          
          <div className="flex justify-center items-center gap-4 mt-6">
            <Button onClick={goToPreviousPage} disabled={currentPage === 0} variant="outline" className="bg-white text-black hover:bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm font-medium text-black">
              Page {currentPage + 1} of {pageCount}
            </span>
            <Button onClick={goToNextPage} disabled={currentPage === pageCount - 1} variant="outline" className="bg-white text-black hover:bg-gray-100">
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          
          {searchQuery && !hasMatches && (
            <p className="text-center text-gray-500 mt-6">No results found for "{searchQuery}"</p>
          )}
        </div>
      </main>
    </div>
  );
}
