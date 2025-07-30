
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Calendar as CalendarIcon, User } from 'lucide-react';
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { getLuckyNumbers } from '@/app/actions';
import { cn } from '@/lib/utils';
import type { GenerateLuckyNumbersInput } from '@/ai/flows/generate-lucky-numbers';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  birthdate: z.date({ required_error: "A date of birth is required." }),
});

type FormValues = z.infer<typeof formSchema>;

export default function LuckyNumberPage() {
  const [loading, setLoading] = useState(false);
  const [luckyNumbers, setLuckyNumbers] = useState<number[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    setLuckyNumbers([]);

    const input: GenerateLuckyNumbersInput = {
      name: data.name,
      birthdate: format(data.birthdate, 'yyyy-MM-dd'),
      luckyNumberCount: 6,
    };

    try {
      const result = await getLuckyNumbers(input);
      if (result.luckyNumbers) {
        setLuckyNumbers(result.luckyNumbers);
      }
    } catch (error) {
      toast({
        title: "Error Generating Numbers",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-100 text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b">
        <Button asChild variant="ghost" className="h-10 w-10 p-0">
          <Link href="/number-pattern">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
          Your Lucky Numbers
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 p-4 flex flex-col items-center">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Find Your Lucky Numbers</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input placeholder="Enter your name" {...field} className="pl-10 bg-white text-black" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="birthdate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Your Birthdate</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-full pl-3 text-left font-normal bg-white text-black",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? (
                                  format(field.value, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) =>
                                date > new Date() || date < new Date("1900-01-01")
                              }
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600" disabled={loading}>
                    {loading ? (
                      'Generating...'
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" /> Generate Numbers
                      </>
                    )}
                  </Button>
                </form>
              </Form>

              {luckyNumbers.length > 0 && (
                <div className="mt-8 text-center">
                  <h3 className="text-lg font-semibold mb-4">Your AI-Generated Lucky Numbers:</h3>
                  <div className="flex justify-center gap-2">
                    {luckyNumbers.map((num, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center h-12 w-12 bg-yellow-400 text-black font-bold text-xl rounded-full shadow-lg"
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
