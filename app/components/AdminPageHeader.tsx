'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils'; // assuming you have cn helper from shadcn/tailwind-merge

interface AdminPageHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backUrl?: string;           // optional - if not provided, uses router.back()
  rightActions?: React.ReactNode;
  className?: string;
}

export default function AdminPageHeader({
  title,
  subtitle,
  showBackButton = true,
  backUrl,
  rightActions,
  className,
}: AdminPageHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (backUrl) {
      router.push(backUrl);
    } else {
      router.back();
    }
  };

  return (
    <div className={cn(' flex flex-col box-border  p-2 pt-10 gap-4 h-[10dvh] sm:flex-row sm:items-center sm:justify-between', className)}>
      {/* Left side: Back + Title + Subtitle */}
      <div className="flex items-center gap-4">
        {showBackButton && (
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full border border-input bg-background hover:bg-muted/80 text-muted-foreground hover:text-foreground"
            onClick={handleBack}
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}

        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Right side: Actions / Buttons */}
      <div className="flex items-center gap-3">
        {rightActions}
      </div>
    </div>
  );
}