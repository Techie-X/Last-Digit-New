
"use client";

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-100 text-black">
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b">
        <Button asChild variant="ghost" className="h-10 w-10 p-0">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-lg md:text-xl font-bold text-center truncate px-2">
          Privacy Policy
        </h1>
        <div className="w-10" />
      </header>
      
      <main className="flex-1 p-4">
        <ScrollArea className="h-full">
          <div className="mx-auto max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Policy for LAST</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-700">
                <p><strong>Effective Date:</strong> 04/08/2025</p>

                <p>At LAST, we are committed to respecting your privacy. This Privacy Policy explains how our app handles your information.</p>

                <h3 className="font-bold text-base text-black">1. No Data Collection</h3>
                <p>We do not collect, store, or share any personal information. The app is designed to run entirely on your device without transmitting any data to our servers or any third-party services.</p>

                <h3 className="font-bold text-base text-black">2. No Permissions Required</h3>
                <p>The LAST app does not request or access any of the following:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Camera</li>
                  <li>Microphone</li>
                  <li>Gallery or Photos</li>
                  <li>Location</li>
                  <li>Contacts</li>
                  <li>Files and Media</li>
                </ul>

                <h3 className="font-bold text-base text-black">3. No Account or Login</h3>
                <p>You do not need to create an account or log in to use this app. We believe in providing a simple and private user experience.</p>

                <h3 className="font-bold text-base text-black">4. No Ads or Analytics</h3>
                <p>We do not use any advertising or analytics tools. Your activity within the app is not tracked or analyzed in any way.</p>
                
                <h3 className="font-bold text-base text-black">5. Children’s Privacy</h3>
                <p>This app is suitable for all users. Since we do not collect any information, we also fully comply with children’s privacy laws such as COPPA and similar global standards.</p>

                <h3 className="font-bold text-base text-black">6. Changes to this Policy</h3>
                <p>We may update this privacy policy in the future. If we do, we will post the updated policy here. Since the app does not have a login or notification system, please check this page periodically.</p>

                <h3 className="font-bold text-base text-black">7. Contact Us</h3>
                <p>If you have any questions or concerns about this Privacy Policy, you can contact us at: help.lastdigit@gmail.com</p>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
