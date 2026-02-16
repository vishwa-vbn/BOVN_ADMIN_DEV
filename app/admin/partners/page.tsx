'use client';

import { DataTablePartners } from '@/app/components/DataTablePartners';
import { usePartnersQuery } from '@/queries/queries/partners';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  AlertCircle,
  Users,
  Plus,
  AlertTriangle,
  Search,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PartnersPage() {
  const { data: partners = [], isLoading, error } = usePartnersQuery();
    const router = useRouter();
  

  const [searchValue, setSearchValue] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // only this gets passed to table

  const handleSearch = () => {
    setSearchTerm(searchValue.trim());
  };

  // Optional: allow pressing Enter to search
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto py-6 px-4 sm:px-6">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-9 w-44 rounded-md" />
            <Skeleton className="h-9 w-40 rounded-md" />
          </div>
          <div className="border bg-card shadow-sm rounded-[5px]">
            <div className="p-5">
              <div className="space-y-4">
                <Skeleton className="h-7 w-56 rounded-md" />
                <div className="space-y-3">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Skeleton className="h-9 w-9 rounded-md" />
                      <Skeleton className="h-4 flex-1 rounded" />
                      <Skeleton className="h-4 w-44 rounded" />
                      <Skeleton className="h-4 w-28 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-6 px-4 sm:px-6">
        <Alert variant="destructive" className="rounded-[5px] border-destructive/40">
          <AlertTriangle className="h-5 w-5" />
          <AlertTitle>Failed to load partners</AlertTitle>
          <AlertDescription className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            {error instanceof Error ? error.message : 'Network or server error'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Users className="h-7 w-7 text-primary" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Partners</h1>
            </div>
          </div>
 <Button size="sm" className="gap-1.5   h-9 px-4 rounded-[5px] "
 onClick={() => router.push('/admin/partners/new')}
 >
            <Plus className="h-4 w-4" />
            New Partner
          </Button>
         
        </div>

          
        

        <div className="  ">

          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-0 py-3.5">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold">All Partners</h2>
              <span className="text-xs text-muted-foreground">
                ({partners.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-64 sm:w-56 lg:w-48">
                <Input
                  placeholder="Search partners..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="h-9 pl-8 pr-4 text-sm rounded-[5px]"
                />
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              </div>

              <Button
                size="sm"
                className="h-9 px-4 rounded-[5px]"
                onClick={handleSearch}
                disabled={!searchValue.trim()}
              >
                Search
              </Button>
            </div>
          </div>

          <div className="p-0 pt-4">
            {/* Pass the confirmed search term only */}
            <DataTablePartners data={partners} searchTerm={searchTerm} />
          </div>
        </div>
      </div>
    </div>
  );
}