"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { getLuckyNumbers } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  birthdate: z.date({
    required_error: "Your birthdate is required.",
  }),
  luckyNumberCount: z.string().transform(Number),
});

export function LuckyNumberGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [luckyNumbers, setLuckyNumbers] = useState<number[] | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      luckyNumberCount: "5",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setLuckyNumbers(null);
    try {
      const result = await getLuckyNumbers({
        name: values.name,
        birthdate: format(values.birthdate, "yyyy-MM-dd"),
        luckyNumberCount: values.luckyNumberCount,
      });
      setLuckyNumbers(result.luckyNumbers);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description:
          error instanceof Error
            ? error.message
            : "An unknown error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const renderLuckyNumbers = () => {
    if (isLoading) {
      const count = Number(form.getValues("luckyNumberCount"));
      return (
        <div className="flex flex-wrap justify-center gap-4">
          {Array.from({ length: count }).map((_, index) => (
            <Skeleton key={index} className="h-16 w-16 rounded-full" />
          ))}
        </div>
      );
    }

    if (luckyNumbers) {
      return (
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
          {luckyNumbers.map((num, index) => (
            <div
              key={index}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground shadow-lg transition-all duration-300 ease-in-out hover:scale-110 sm:h-16 sm:w-16"
              style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`, opacity: 0 }}
            >
              {num}
            </div>
          ))}
        </div>
      );
    }
    
    return null;
  };
  
  return (
    <>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. John Doe" {...field} />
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
                  <FormLabel>Birthdate</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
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
          </div>
          <FormField
            control={form.control}
            name="luckyNumberCount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>How many numbers?</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value.toString()}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select amount" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="3">3 Numbers</SelectItem>
                    <SelectItem value="5">5 Numbers</SelectItem>
                    <SelectItem value="7">7 Numbers</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full active:scale-95" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Generate Numbers
          </Button>
        </form>
      </Form>
      {(isLoading || luckyNumbers) && (
        <div className="mt-8 rounded-lg border bg-background/50 p-4">
          <h3 className="mb-4 text-center font-headline text-lg font-semibold">
            Your Lucky Numbers
          </h3>
          {renderLuckyNumbers()}
        </div>
      )}
    </>
  );
}
