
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
                <CardTitle>Privacy Policy for Lucky Sevens</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-700">
                <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>

                <p>Welcome to Lucky Sevens ("we", "our", "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application (the "App"). Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the application.</p>

                <h3 className="font-bold text-base text-black">Information We Collect</h3>
                <p>We may collect information about you in a variety of ways. The information we may collect via the App includes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Personal Data:</strong> Personally identifiable information, such as your name and date of birth, that you voluntarily give to us when using features like the Lucky Number Generator. You are under no obligation to provide us with personal information of any kind; however, your refusal to do so may prevent you from using certain features of the App.
                  </li>
                  <li>
                    <strong>Lottery Data:</strong> We store and display historical lottery result data to provide features like Jodi Finder and Number Pattern Analysis. This data is not linked to any personal user information.
                  </li>
                  <li>
                    <strong>Usage Data:</strong> We may automatically collect standard usage data and metrics through services like Firebase Analytics to understand how our App is being used and to improve user experience. This may include your device type, IP address, and interactions within the App.
                  </li>
                </ul>

                <h3 className="font-bold text-base text-black">How We Use Your Information</h3>
                <p>Having accurate information permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the App to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Generate personalized lucky numbers based on the data you provide.</li>
                  <li>Analyze usage and trends to improve our App and services.</li>
                  <li>Maintain and operate the App.</li>
                  <li>Provide you with customer support.</li>
                </ul>

                <h3 className="font-bold text-base text-black">Third-Party Services</h3>
                <p>We use Firebase, a platform developed by Google, for backend services, including database management (Firestore) and analytics. Firebase has its own privacy policy, and we encourage you to review it. We do not share your personally identifiable information with any other third parties.</p>

                <h3 className="font-bold text-base text-black">Security of Your Information</h3>
                <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.</p>

                <h3 className="font-bold text-base text-black">Changes to This Privacy Policy</h3>
                <p>We may update this Privacy Policy from time to time. We will notify you of any changes by updating the "Last Updated" date of this Privacy Policy. You are encouraged to periodically review this Privacy Policy to stay informed of updates.</p>

                <h3 className="font-bold text-base text-black">Contact Us</h3>
                <p>If you have questions or comments about this Privacy Policy, please contact us at: [Your Contact Email or Form Link]</p>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
