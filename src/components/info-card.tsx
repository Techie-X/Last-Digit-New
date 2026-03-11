import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface InfoCardProps {
  icon: LucideIcon;
  title: string | React.ReactNode;
  className?: string;
  iconBgColor?: string;
}

export function InfoCard({ icon: Icon, title, className, iconBgColor }: InfoCardProps) {
  const isShareCard = className?.includes('share-card');

  return (
    <Card className={cn("rounded-[7px] border-none bg-white shadow-lg", className)}>
      <CardContent className={cn(
        "flex items-center justify-center gap-3 text-center py-[6.5px] px-[5px]",
        isShareCard ? "flex-row" : "flex-col"
      )}>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", iconBgColor)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <p className="text-sm font-medium text-slate-800">{title}</p>
      </CardContent>
    </Card>
  );
}
