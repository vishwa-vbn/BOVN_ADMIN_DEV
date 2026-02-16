// app/admin/partners/[id]/page.tsx

import PartnerDetailClient from './EditPartnerDetail';

export default async function PartnerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;


  return <PartnerDetailClient params={resolvedParams} />;
}

