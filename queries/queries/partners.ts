'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';

// ── List of all partners ────────────────────────────────────────────────
export const getPartnersQuery = () => ({
  queryKey: ['partners'],
  queryFn: async () => {
    const res = await fetch('/api/partners', { credentials: 'include' });
    if (!res.ok) throw new Error('Failed to fetch partners');
    return res.json();
  },
});

export const usePartnersQuery = () => useQuery(getPartnersQuery());

// ── Single partner by ID ────────────────────────────────────────────────
export const getPartnerQuery = (id: string) => ({
  queryKey: ['partner', id],
  queryFn: async () => {
    const res = await fetch(`/api/partners/${id}`, { credentials: 'include' });
    if (!res.ok) {
      if (res.status === 404) throw new Error('Partner not found');
      throw new Error('Failed to fetch partner');
    }
    return res.json();
  },
  enabled: !!id, // only run when id exists
  retry: (failureCount, error) => {
    if (error.message === 'Partner not found') return false;
    return failureCount < 3;
  },
});

export const usePartnerQuery = (id: string) => useQuery(getPartnerQuery(id));

// Optional: helper to invalidate both list and single item
export const invalidatePartnerQueries = (queryClient: ReturnType<typeof useQueryClient>, id?: string) => {
  queryClient.invalidateQueries({ queryKey: ['partners'] });
  if (id) {
    queryClient.invalidateQueries({ queryKey: ['partner', id] });
  }
};