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
  return (
    <Card className={cn("rounded-2xl border-none bg-white shadow-lg", className)}>
      <CardContent className="flex flex-col items-center justify-center gap-3 p-4 text-center">
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-full", iconBgColor)}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <p className="text-sm font-medium text-slate-800">{title}</p>
      </CardContent>
    </Card>
  );
}
