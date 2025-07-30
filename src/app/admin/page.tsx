
"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from '@/hooks/use-firestore';
import { doc, getDoc, setDoc, serverTimestamp, type Firestore } from 'firebase/firestore';
import { format, parseISO } from 'date-fns';
import { withAuth } from '@/components/with-auth';

const timeSlots = ['11 AM', '12 PM', '04 PM', '07 PM', '09 PM'];

type TimeSlotData = {
  jodi: string;
  lastNumber: string;
};

type DailyData = {
  [key: string]: TimeSlotData;
};

const getInitialData = (): DailyData => {
    const initialData: DailyData = {};
    timeSlots.forEach(slot => {
        initialData[slot] = { jodi: '', lastNumber: '' };
    });
    return initialData;
};

function AdminPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [data, setData] = useState<DailyData>(getInitialData());
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();

  const fetchDataForDate = useCallback(async (db: Firestore, date: string) => {
      setLoading(true);
      const docId = format(parseISO(date), 'dd-MM-yy');
      try {
          const docRef = doc(db, 'jodiData', docId);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
              const fetchedTimes = docSnap.data().times || {};
              const initialData = getInitialData();
              for (const slot of timeSlots) {
                  if (fetchedTimes[slot]) {
                      initialData[slot] = fetchedTimes[slot];
                  }
              }
              setData(initialData);
          } else {
              setData(getInitialData());
          }
      } catch (error) {
          console.error("Error fetching data: ", error);
          toast({
              title: "Error",
              description: "Failed to fetch data. Check permissions and network.",
              variant: "destructive",
          });
      } finally {
          setLoading(false);
      }
  }, [toast]);

  useEffect(() => {
    if (db && selectedDate) {
        fetchDataForDate(db, selectedDate);
    }
  }, [selectedDate, db, fetchDataForDate]);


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
    if (!db) {
        toast({
            title: "Database Error",
            description: "Not connected to the database.",
            variant: "destructive",
          });
        return;
    }
    
    setLoading(true);
    const docId = format(parseISO(selectedDate), 'dd-MM-yy');
    
    try {
        const docRef = doc(db, 'jodiData', docId);
        await setDoc(docRef, { 
            times: data,
            createdAt: serverTimestamp()
        }, { merge: true });

        toast({
            title: "Success",
            description: `Data for ${docId} has been saved.`,
        });
    } catch (error) {
        console.error("Error saving data: ", error);
        toast({
            title: "Error",
            description: "Failed to save data. Check permissions and network.",
            variant: "destructive",
        });
    } finally {
        setLoading(false);
    }
  };
  
  if (!db) {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-100 text-black">
            <div>Connecting to Database...</div>
        </div>
    );
  }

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
                    className="w-full max-w-xs bg-white text-black" 
                    disabled={loading}
                  />
                </div>
                
                {loading ? (
                    <div className="text-center py-8">Loading data for selected date...</div>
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
                            className="mt-1 block w-full bg-white text-black"
                            disabled={loading}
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
                            className="mt-1 block w-full bg-white text-black"
                            disabled={loading}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                )}
                <div className="mt-8 flex justify-end">
                  <Button type="submit" className="bg-orange-500 hover:bg-orange-600" disabled={loading}>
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

export default withAuth(AdminPage);
