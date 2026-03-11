
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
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

export default function JodiFinderPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [jodiData, setJodiData] = useState<RowData[]>([]);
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
            const q = query(jodiCollectionRef, orderBy('createdAt', 'desc'), limit(90));
            const querySnapshot = await getDocs(q);

            const data: RowData[] = [];
            querySnapshot.forEach((doc) => {
                // The doc.id is already the formatted date string 'dd-MM-yy'
                data.push({ date: doc.id, times: doc.data().times });
            });
            
            setJodiData(data);
        } catch (error) {
            console.error("Error fetching jodi data: ", error);
        }
        setLoading(false);
    };

    fetchData();
  }, [db]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 2);
    setSearchQuery(value);
  };
  
  const hasMatches = jodiData.some(row => 
    Object.values(row.times).some(time => time.jodi?.includes(searchQuery) && searchQuery)
  );
  
  if (!db) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-white text-black">Connecting to database...</div>;
  }

  return (
    <div className="flex h-screen w-full flex-col bg-white text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-[#2a3a7c] text-white">
        <Button asChild variant="ghost" className="h-10 w-10 p-0 text-white hover:bg-white/20">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-lg md:text-xl font-bold text-center px-2 leading-tight">
          First Prize Last Jodi<br />Number
        </h1>
        <div className="w-10" />
      </header>
      
      <div className="p-4 flex items-center gap-4 border-b">
        <label htmlFor="search-number" className="font-bold text-black shrink-0">SEARCH</label>
        <Input
          id="search-number"
          type="text"
          placeholder="Search Number"
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full bg-white border-gray-400 text-black placeholder:text-gray-500 focus:ring-orange-500 rounded-md"
          maxLength={2}
        />
      </div>

      <main className="flex-1 overflow-y-auto">
        <div className="min-h-0">
            <Table className="border-collapse">
              <TableHeader className="sticky top-0 bg-white z-10">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[100px] text-white font-semibold bg-[#F54927] text-center text-[15.5px] p-1 h-10 border-r border-b border-black">DATE</TableHead>
                  {timeSlots.map((slot, index) => (
                    <TableHead key={slot} className={`w-[60px] text-white font-semibold bg-[#F54927] text-center text-[15.5px] p-1 h-10 border-b border-black ${index < timeSlots.length - 1 ? 'border-r border-black' : ''}`}>{slot}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                    <TableRow>
                        <TableCell colSpan={timeSlots.length + 1} className="text-center p-8">Loading...</TableCell>
                    </TableRow>
                ) : (
                jodiData.map(({ date, times }) => (
                  <TableRow key={date} className="border-b border-black hover:bg-gray-50">
                    <TableCell className="font-medium text-center text-[18px] p-2 border-r border-black">{date}</TableCell>
                    {timeSlots.map((slot, index) => {
                      const number = times[slot]?.jodi || '';
                      const isHighlighted = searchQuery && number.includes(searchQuery);
                      return (
                        <TableCell key={slot} className={`text-center text-[18px] p-2 font-medium ${index < timeSlots.length - 1 ? 'border-r border-black' : ''}`}>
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
