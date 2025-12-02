import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  className?: string;
  iconBgColor?: string;
}

export function InfoCard({ icon: Icon, title, className, iconBgColor }: InfoCardProps) {
  const isShareCard = className?.includes('share-card');

  return (
    <Card className={cn("rounded-lg border-none bg-white shadow-lg", className)}>
      <CardContent className={cn(
        "flex items-center justify-center gap-3 p-3 text-center",
        isShareCard ? "flex-row" : "flex-col"
      )}>
        <div className={cn("flex items-center justify-center rounded-full", iconBgColor, isShareCard ? "h-10 w-10" : "h-10 w-10")}>
          <Icon className={cn("text-white", isShareCard ? "h-5 w-5" : "h-5 w-5")} />
        </div>
        <p className="text-sm font-medium text-slate-800">{title}</p>
      </CardContent>
    </Card>
  );
}
