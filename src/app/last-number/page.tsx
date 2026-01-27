
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { useFirestore } from '@/hooks/use-firestore';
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
import { collection, getDocs, query, limit, orderBy } from 'firebase/firestore';

type TimeData = {
    jodi: string;
    lastNumber: string;
};

type Times = {
    [key: string]: TimeData;
};

type RowData = {
    date: string;
    times: Times;
};

const timeSlots = ['11 AM', '12 PM', '04 PM', '07 PM', '09 PM'];

export default function LastNumberFinderPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [lastNumberData, setLastNumberData] = useState<RowData[]>([]);
  const [loading, setLoading] = useState(true);
  const db = useFirestore();

  useEffect(() => {
    const fetchData = async () => {
        if (!db) {
            return;
        }
        setLoading(true);
        try {
            const jodiCollectionRef = collection(db, 'jodiData');
            const q = query(jodiCollectionRef, orderBy('createdAt', 'desc'), limit(20));
            const querySnapshot = await getDocs(q);

            const data: RowData[] = [];
            querySnapshot.forEach((doc) => {
                data.push({ date: doc.id, times: doc.data().times });
            });

            setLastNumberData(data);
        } catch (error) {
            console.error("Error fetching last number data: ", error);
        }
        setLoading(false);
    };

    fetchData();
  }, [db]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 1);
    setSearchQuery(value);
  };
  
  const hasMatches = lastNumberData.some(row => 
    Object.values(row.times).some(time => time.lastNumber?.includes(searchQuery) && searchQuery)
  );
  
  if (!db) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-white text-black">Connecting to database...</div>;
  }

  return (
    <div className="flex h-screen w-full flex-col bg-white text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-white/80 backdrop-blur-sm border-b">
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
      
      <div className="p-4 border-b">
        <div className="mx-auto max-w-xl w-full">
            <div className="relative">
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
        </div>
      </div>
      
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-0">
            <Table className="border-collapse">
              <TableHeader className="sticky top-0 bg-white z-10">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[100px] text-white font-semibold bg-sky-500 text-center text-[14px] p-1 h-10 border-r border-b">Date</TableHead>
                  {timeSlots.map((slot, index) => (
                    <TableHead key={slot} className={`w-[60px] text-white font-semibold bg-sky-500 text-center text-[14px] p-1 h-10 border-b ${index < timeSlots.length - 1 ? 'border-r' : ''}`}>{slot}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                 {loading ? (
                    <TableRow>
                        <TableCell colSpan={timeSlots.length + 1} className="text-center p-8">Loading...</TableCell>
                    </TableRow>
                ) : (
                lastNumberData.map(({ date, times }) => (
                  <TableRow key={date} className="border-b-gray-200 hover:bg-gray-50">
                    <TableCell className="font-medium text-center text-[14px] p-2 border-r">{date}</TableCell>
                    {timeSlots.map((slot, index) => {
                      const number = times[slot]?.lastNumber || '';
                      const isHighlighted = searchQuery && number.includes(searchQuery);
                      return (
                        <TableCell key={slot} className={`text-center text-[14px] p-2 font-medium ${index < timeSlots.length - 1 ? 'border-r' : ''}`}>
                           <span className={`transition-all duration-300 ${isHighlighted ? 'bg-yellow-400 text-black px-2 py-1 rounded-md' : 'text-gray-800'}`}>
                            {number || '-'}
                           </span>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))
                )}
              </TableBody>
            </Table>
            {searchQuery && !hasMatches && !loading && (
                <p className="text-center text-gray-500 mt-6">No results found for "{searchQuery}"</p>
            )}
        </div>
      </main>
    </div>
  );
}
