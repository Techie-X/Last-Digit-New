import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
  cardContentClassName?: string;
}

export function FeatureCard({ icon: Icon, title, description, children, className, cardContentClassName }: FeatureCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 bg-card/50 p-4">
        <div className="mt-1 flex-shrink-0 rounded-lg bg-primary/10 p-2 ring-1 ring-primary/20">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-grow">
          <CardTitle className="font-headline text-lg">{title}</CardTitle>
          <CardDescription className="text-sm">{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className={cn("p-4 md:p-6", cardContentClassName)}>
        {children}
      </CardContent>
    </Card>
  );
}
