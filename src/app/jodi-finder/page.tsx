import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function JodiFinderPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-b from-[#2a3a7c] to-[#1e2a5c] text-white">
      <header className="flex items-center justify-between p-4">
        <Button asChild variant="ghost" className="h-10 w-10 p-0">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-xl font-bold">
          First Prize Last Jodi Number
        </h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 p-4">
        <div className="text-center text-white">
          <p>Page content will go here.</p>
        </div>
      </main>
    </div>
  );
}
