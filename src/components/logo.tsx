import { MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <MessageSquare className="h-7 w-7 text-primary" />
      <h1 className="text-xl font-bold text-foreground">ChatWave</h1>
    </div>
  );
}
