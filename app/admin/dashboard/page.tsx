// app/admin/dashboard/page.tsx
'use client';

import { useQuery } from '@tanstack/react-query';
import { getAdminStats } from '@/queries/queries/adminStats';

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery(getAdminStats());

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2>Total Partners</h2>
          <p>{stats?.totalPartners}</p>
        </div>
        {/* Add more stats */}
      </div>
    </div>
  );
}