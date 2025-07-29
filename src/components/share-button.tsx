"use client";

import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

export function ShareButton() {
  const { toast } = useToast();
  const [isShareSupported, setIsShareSupported] = useState(false);

  useEffect(() => {
    if (typeof navigator.share === 'function') {
      setIsShareSupported(true);
    }
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: "Lucky Sevens",
      text: "Check out Lucky Sevens for lottery results and lucky numbers!",
      url: window.location.href,
    };
    
    try {
      if (isShareSupported) {
        await navigator.share(shareData);
      } else {
        // Fallback for desktop or unsupported browsers
        await navigator.clipboard.writeText(shareData.url);
        toast({
          title: "Link Copied!",
          description: "The app link has been copied to your clipboard.",
        });
      }
    } catch (error) {
      console.error("Share failed:", error);
      toast({
        variant: "destructive",
        title: "Share Failed",
        description: "Could not share at this moment. Please try again.",
      });
    }
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleShare} className="active:scale-95">
      <Share2 className="h-5 w-5" />
      <span className="sr-only">Share App</span>
    </Button>
  );
}
