
"use client";

import { useState, useEffect } from 'react';
import { getDb } from '@/lib/firebase';
import { doc, setDoc, getDoc, type Firestore } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast"
import { format, parse } from 'date-fns';

const timeSlots = ['11 AM', '12 PM', '04 PM', '07 PM', '09 PM'];

type TimeSlotData = {
  jodi: string;
  lastNumber: string;
};

type DailyData = {
  [key: string]: TimeSlotData;
};

export default function AdminPage() {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [data, setData] = useState<DailyData>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchDataForDate = async (dateStr: string) => {
      const db = getDb();
      if (!db) return;
      setLoading(true);
      const date = parse(dateStr, 'yyyy-MM-dd', new Date());
      const docId = format(date, 'dd-MM-yy');
      const docRef = doc(db, 'jodiData', docId);
      
      try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const fetchedData = docSnap.data().times;
          const formattedData: DailyData = {};
          timeSlots.forEach(slot => {
              formattedData[slot] = { 
                  jodi: fetchedData[slot]?.jodi || '', 
                  lastNumber: fetchedData[slot]?.lastNumber || '' 
              };
          });
          setData(formattedData);
        } else {
          const emptyData: DailyData = {};
          timeSlots.forEach(slot => {
              emptyData[slot] = { jodi: '', lastNumber: '' };
          });
          setData(emptyData);
        }
      } catch (error) {
        console.error("Error fetching data: ", error);
        toast({
          title: "Error",
          description: "Failed to fetch data. Please try again.",
          variant: "destructive",
        })
      }
      setLoading(false);
    };
    
    fetchDataForDate(selectedDate);
  }, [selectedDate, toast]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  const handleInputChange = (time: string, type: 'jodi' | 'lastNumber', value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    let maxLength = type === 'jodi' ? 2 : 1;
    
    setData(prevData => ({
      ...prevData,
      [time]: {
        ...prevData[time],
        [type]: numericValue.slice(0, maxLength),
      }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const db = getDb();
    if (!db) {
        toast({
            title: "Error",
            description: "Database connection not available.",
            variant: "destructive",
        });
        return;
    }
    setLoading(true);

    const date = parse(selectedDate, 'yyyy-MM-dd', new Date());
    const docId = format(date, 'dd-MM-yy');
    const docRef = doc(db, 'jodiData', docId);

    const dataToSave: { [key: string]: TimeSlotData } = {};
    Object.entries(data).forEach(([time, values]) => {
      dataToSave[time] = {
        jodi: values.jodi || '',
        lastNumber: values.lastNumber || ''
      };
    });

    try {
      await setDoc(docRef, { times: dataToSave }, { merge: true });
      toast({
        title: "Success",
        description: `Data for ${docId} has been saved successfully.`,
      })
    } catch (error) {
      console.error("Error writing document: ", error);
      toast({
        title: "Error",
        description: "Failed to save data. Please try again.",
        variant: "destructive",
      })
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-100 text-black">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="mx-auto max-w-4xl py-4 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="mx-auto max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Manage Daily Numbers</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label htmlFor="date-picker" className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                  <Input 
                    type="date" 
                    id="date-picker"
                    value={selectedDate} 
                    onChange={handleDateChange} 
                    className="w-full max-w-xs" 
                  />
                </div>
                
                {loading ? (
                    <div className="text-center p-8">Loading data...</div>
                ) : (
                <div className="space-y-6">
                  {timeSlots.map(time => (
                    <div key={time} className="p-4 border rounded-lg">
                      <h3 className="font-semibold text-lg mb-4">{time}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor={`jodi-${time}`} className="block text-sm font-medium text-gray-700">First Prize Last Jodi Number (2 digits)</label>
                          <Input
                            id={`jodi-${time}`}
                            type="text"
                            value={data[time]?.jodi || ''}
                            onChange={(e) => handleInputChange(time, 'jodi', e.target.value)}
                            maxLength={2}
                            className="mt-1 block w-full"
                          />
                        </div>
                        <div>
                          <label htmlFor={`lastNumber-${time}`} className="block text-sm font-medium text-gray-700">First Prize Last Number (1 digit)</label>
                          <Input
                            id={`lastNumber-${time}`}
                            type="text"
                            value={data[time]?.lastNumber || ''}
                            onChange={(e) => handleInputChange(time, 'lastNumber', e.target.value)}
                            maxLength={1}
                            className="mt-1 block w-full"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                )}

                <div className="mt-8 flex justify-end">
                  <Button type="submit" disabled={loading} className="bg-orange-500 hover:bg-orange-600">
                    {loading ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
