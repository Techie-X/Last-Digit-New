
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
const jodiData = [
    { date: '15-07-24', times: { '11 AM': '45', '12 PM': '82', '04 PM': '19', '07 PM': '67', '09 PM': '33' } },
    { date: '14-07-24', times: { '11 AM': '23', '12 PM': '55', '04 PM': '', '07 PM': '91', '09 PM': '07' } },
    { date: '13-07-24', times: { '11 AM': '78', '12 PM': '42', '04 PM': '33', '07 PM': '60', '09 PM': '15' } },
    { date: '12-07-24', times: { '11 AM': '99', '12 PM': '10', '04 PM': '45', '07 PM': '', '09 PM': '88' } },
    { date: '11-07-24', times: { '11 AM': '05', '12 PM': '67', '04 PM': '73', '07 PM': '29', '09 PM': '51' } },
    { date: '10-07-24', times: { '11 AM': '11', '12 PM': '22', '04 PM': '34', '07 PM': '48', '09 PM': '59' } },
    { date: '09-07-24', times: { '11 AM': '63', '12 PM': '77', '04 PM': '81', '07 PM': '', '09 PM': '90' } },
    { date: '08-07-24', times: { '11 AM': '14', '12 PM': '25', '04 PM': '36', '07 PM': '47', '09 PM': '58' } },
    { date: '07-07-24', times: { '11 AM': '69', '12 PM': '70', '04 PM': '82', '07 PM': '93', '09 PM': '04' } },
    { date: '06-07-24', times: { '11 AM': '16', '12 PM': '27', '04 PM': '38', '07 PM': '49', '09 PM': '60' } },
    { date: '05-07-24', times: { '11 AM': '55', '12 PM': '43', '04 PM': '31', '07 PM': '20', '09 PM': '19' } },
    { date: '04-07-24', times: { '11 AM': '87', '12 PM': '65', '04 PM': '', '07 PM': '41', '09 PM': '32' } },
    { date: '03-07-24', times: { '11 AM': '12', '12 PM': '34', '04 PM': '56', '07 PM': '78', '09 PM': '99' } },
    { date: '02-07-24', times: { '11 AM': '01', '12 PM': '23', '04 PM': '45', '07 PM': '', '09 PM': '67' } },
    { date: '01-07-24', times: { '11 AM': '89', '12 PM': '98', '04 PM': '76', '07 PM': '65', '09 PM': '54' } },
    { date: '30-06-24', times: { '11 AM': '43', '12 PM': '21', '04 PM': '09', '07 PM': '87', '09 PM': '65' } },
    { date: '29-06-24', times: { '11 AM': '11', '12 PM': '22', '04 PM': '33', '07 PM': '44', '09 PM': '55' } },
    { date: '28-06-24', times: { '11 AM': '66', '12 PM': '77', '04 PM': '', '07 PM': '88', '09 PM': '99' } },
    { date: '27-06-24', times: { '11 AM': '10', '12 PM': '20', '04 PM': '30', '07 PM': '40', '09 PM': '50' } },
    { date: '26-06-24', times: { '11 AM': '13', '12 PM': '24', '04 PM': '35', '07 PM': '46', '09 PM': '57' } },
];

const timeSlots = ['11 AM', '12 PM', '04 PM', '07 PM', '09 PM'];
const ITEMS_PER_PAGE = 15;

export default function JodiFinderPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 2);
    setSearchQuery(value);
  };
  
  const pageCount = Math.ceil(jodiData.length / ITEMS_PER_PAGE);
  const paginatedData = jodiData.slice(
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
          First Prize Last Jodi Number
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
              maxLength={2}
            />
          </div>

          <Card className="bg-white border rounded-md overflow-hidden" style={{borderRadius: '6px'}}>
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
