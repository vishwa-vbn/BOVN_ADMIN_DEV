// app/admin/partners/[id]/page.tsx

import PartnerDetailClient from './PartnerDetailClient';

export default async function PartnerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;


  return <PartnerDetailClient params={resolvedParams} />;
}
