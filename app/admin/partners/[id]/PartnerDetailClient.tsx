// 'use client';

// import { useRouter } from 'next/navigation';
// import { usePartnerQuery } from '@/queries/queries/partners';
// import { Skeleton } from '@/components/ui/skeleton';
// import { Button } from '@/components/ui/button';
// import { ArrowLeft, Edit, Trash2,List } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from '@/components/ui/alert-dialog';
// import { toast } from 'sonner';
// import AdminPageHeader from '@/app/components/AdminPageHeader'; // ← assuming you can reuse this

// interface PartnerDetailClientProps {
//   params: { id: string };
// }

// export default function PartnerDetailClient({ params }: PartnerDetailClientProps) {
//   const router = useRouter();
//   const id = params.id;

//   const { data: partner, isLoading, error } = usePartnerQuery(id);

//   const [activitiesOpen, setActivitiesOpen] = useState(false);
//   if (isLoading) {
//     return (
//       <div className="w-full h-full px-5 box-border">
//         <AdminPageHeader
//           title="Partner Details"
//           subtitle="Loading partner information..."
//           showBackButton={true}
//           backUrl="/admin/partners"
        

//         />
        
//         <div className="h-[90dvh] py-10 px-2 box-border overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
//           <Card className="shadow-none bg-transparent border-0">
//             <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
//               {Array.from({ length: 10 }).map((_, i) => (
//                 <div key={i}>
//                   <Skeleton className="h-4 w-28 mb-2" />
//                   <Skeleton className="h-10 w-full" />
//                 </div>
//               ))}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     );
//   }

//   if (error || !partner) {
//     return (
//       <div className="w-full h-full px-5 box-border flex items-center justify-center min-h-[70dvh]">
//         <div className="text-center">
//           <p className="text-lg font-medium text-destructive mb-4">
//             {error?.message || 'Partner not found'}
//           </p>
//           <Button onClick={() => router.push('/admin/partners')}>
//             Back to Partners
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   const handleDelete = async () => {
//     try {
//       const res = await fetch(`/api/partners/${id}`, {
//         method: 'DELETE',
//         credentials: 'include',
//       });

//       if (!res.ok) throw new Error('Failed to delete partner');

//       toast.success('Partner removed successfully');
//       router.push('/admin/partners');
//       router.refresh();
//     } catch (err) {
//       toast.error(
//         err instanceof Error ? err.message : 'Failed to delete partner'
//       );
//     }
//   };

//   const getStatusVariant = (status: string) => {
//     switch (status) {
//       case 'APPROVED': return 'default';
//       case 'PENDING':  return 'secondary';
//       case 'REJECTED':
//       case 'SUSPENDED':
//       case 'EXPIRED':  return 'destructive';
//       default:         return 'outline';
//     }
//   };

//   return (
//     <div className="w-full h-full px-4 box-border">
//       {/* ─── Header ──────────────────────────────────────────────── */}
//       <AdminPageHeader
//         title={partner.businessName}
//         subtitle="Partner details & subscription information"
//         showBackButton={true}
//         backUrl="/admin/partners"
//         rightActions={
//           <div className="flex items-center gap-3">


//                <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setActivitiesOpen(true)}
//             >
//               <List className="mr-2 h-4 w-4" />
//               Activities
//             </Button>

//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => router.push(`/admin/partners/${id}/edit`)}
//             >
//               <Edit className="mr-2 h-4 w-4" />
//               Edit Partner
//             </Button>

//             <AlertDialog>
//               <AlertDialogTrigger asChild>
//                 <Button  size="sm">
//                   <Trash2 className="mr-2 h-4 w-4" />
//                   Delete
//                 </Button>
//               </AlertDialogTrigger>
//               <AlertDialogContent>
//                 <AlertDialogHeader>
//                   <AlertDialogTitle>Delete partner?</AlertDialogTitle>
//                   <AlertDialogDescription>
//                     This will permanently remove <strong>{partner.businessName}</strong>.<br />
//                     This action cannot be undone.
//                   </AlertDialogDescription>
//                 </AlertDialogHeader>
//                 <AlertDialogFooter>
//                   <AlertDialogCancel>Cancel</AlertDialogCancel>
//                   <AlertDialogAction
//                     onClick={handleDelete}
//                     className=" text-white hover:bg-destructive/90"
//                   >
//                     Delete Partner
//                   </AlertDialogAction>
//                 </AlertDialogFooter>
//               </AlertDialogContent>
//             </AlertDialog>
//           </div>
//         }
//       />

//       {/* ─── Main content ────────────────────────────────────────── */}
//       <div className="
//         h-[90dvh]
//         py-10
//         px-2
//         box-border
//         overflow-auto
//         [&::-webkit-scrollbar]:hidden
//         [-ms-overflow-style:none]
//         [scrollbar-width:none]
//       ">
//         <Card className="shadow-none bg-transparent border-0">
//           <CardHeader className="pb-6">
//             <CardTitle className="text-xl font-semibold">Partner Information</CardTitle>
//           </CardHeader>

//           <CardContent>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//               {/* Business Name */}
//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Business Name</div>
//                 <div className="text-base font-medium">{partner.businessName}</div>
//               </div>

//               {/* Status – highlighted */}
//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Status</div>
//                 <Badge
//                   variant={getStatusVariant(partner.status)}
//                   className="text-sm px-3 py-1 font-medium"
//                 >
//                   {partner.status}
//                 </Badge>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Partner Type</div>
//                 <div className="text-base capitalize">{partner.partnerType.toLowerCase()}</div>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Email</div>
//                 <div className="text-base">{partner.email}</div>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Phone</div>
//                 <div className="text-base">{partner.phone || '—'}</div>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">City</div>
//                 <div className="text-base">{partner.city || '—'}</div>
//               </div>

//               <div className="md:col-span-2 space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Address</div>
//                 <div className="text-base">{partner.address || '—'}</div>
//               </div>

//               {/* Subscription & numbers section – subtle separation */}
//               <div className="md:col-span-2 pt-4 border-t">
//                 <h3 className="text-lg font-medium mb-4">Subscription & Limits</h3>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Subscription Plan</div>
//                 <div className="text-base font-medium">
//                   {partner.subscriptionPlan || '—'}
//                 </div>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Commission Percent</div>
//                 <div className="text-base font-medium text-emerald-700">
//                   {partner.commissionPercent != null ? `${partner.commissionPercent}%` : '—'}
//                 </div>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Booking Limit</div>
//                 <div className="text-base font-medium">
//                   {partner.bookingLimit != null ? partner.bookingLimit : 'Unlimited'}
//                 </div>
//               </div>

//               <div className="space-y-1">
//                 <div className="text-sm font-medium text-muted-foreground">Bookings Used</div>
//                 <div className="text-base font-medium text-amber-700">
//                   {partner.bookingsUsed ?? 0}
//                 </div>
//               </div>

//               {partner.subscriptionStart && (
//                 <div className="space-y-1">
//                   <div className="text-sm font-medium text-muted-foreground">Subscription Start</div>
//                   <div className="text-base">
//                     {new Date(partner.subscriptionStart).toLocaleDateString('en-IN', {
//                       day: 'numeric',
//                       month: 'long',
//                       year: 'numeric',
//                     })}
//                   </div>
//                 </div>
//               )}

//               {partner.subscriptionEnd && (
//                 <div className="space-y-1">
//                   <div className="text-sm font-medium text-muted-foreground">Subscription End</div>
//                   <div className="text-base">
//                     {new Date(partner.subscriptionEnd).toLocaleDateString('en-IN', {
//                       day: 'numeric',
//                       month: 'long',
//                       year: 'numeric',
//                     })}
//                   </div>
//                 </div>
//               )}

//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }


'use client';

import { useRouter } from 'next/navigation';
import { usePartnerQuery } from '@/queries/queries/partners';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2, List } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import AdminPageHeader from '@/app/components/AdminPageHeader'; // ← assuming you can reuse this
import PartnerActivitiesModal from '@/app/components/PartnerActivitiesModal';
import { useState } from 'react';

interface PartnerDetailClientProps {
  params: { id: string };
}

export default function PartnerDetailClient({ params }: PartnerDetailClientProps) {
  const router = useRouter();
  const id = params.id;

  const { data: partner, isLoading, error } = usePartnerQuery(id);

  const [activitiesOpen, setActivitiesOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="w-full h-full px-5 box-border">
        <AdminPageHeader
          title="Partner Details"
          subtitle="Loading partner information..."
          showBackButton={true}
          backUrl="/admin/partners"
        />
        <div className="h-[90dvh] py-10 px-2 box-border overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <Card className="shadow-none bg-transparent border-0">
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i}>
                  <Skeleton className="h-4 w-28 mb-2" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !partner) {
    return (
      <div className="w-full h-full px-5 box-border flex items-center justify-center min-h-[70dvh]">
        <div className="text-center">
          <p className="text-lg font-medium text-destructive mb-4">
            {error?.message || 'Partner not found'}
          </p>
          <Button onClick={() => router.push('/admin/partners')}>
            Back to Partners
          </Button>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      const res = await fetch(`/api/partners/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Failed to delete partner');

      toast.success('Partner removed successfully');
      router.push('/admin/partners');
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'Failed to delete partner'
      );
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'APPROVED': return 'default';
      case 'PENDING':  return 'secondary';
      case 'REJECTED':
      case 'SUSPENDED':
      case 'EXPIRED':  return 'destructive';
      default:         return 'outline';
    }
  };

  return (
    <div className="w-full h-full px-4 box-border">
      {/* ─── Header ──────────────────────────────────────────────── */}
      <AdminPageHeader
        title={partner.businessName}
        subtitle="Partner details & subscription information"
        showBackButton={true}
        backUrl="/admin/partners"
        rightActions={
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push(`/admin/partners/${id}/edit`)}
            >
              <Edit className="mr-2 h-4 w-4" />
              Edit Partner
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setActivitiesOpen(true)}
            >
              <List className="mr-2 h-4 w-4" />
              Activities
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button  size="sm">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete partner?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently remove <strong>{partner.businessName}</strong>.<br />
                    This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    className=" text-white hover:bg-destructive/90"
                  >
                    Delete Partner
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        }
      />

      {/* ─── Main content ────────────────────────────────────────── */}
      <div className="
        h-[90dvh]
        py-10
        px-2
        box-border
        overflow-auto
        [&::-webkit-scrollbar]:hidden
        [-ms-overflow-style:none]
        [scrollbar-width:none]
      ">
        <Card className="shadow-none bg-transparent border-0">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-semibold">Partner Information</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Business Name */}
              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Business Name</div>
                <div className="text-base font-medium">{partner.businessName}</div>
              </div>

              {/* Status – highlighted */}
              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Status</div>
                <Badge
                  variant={getStatusVariant(partner.status)}
                  className="text-sm px-3 py-1 font-medium"
                >
                  {partner.status}
                </Badge>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Partner Type</div>
                <div className="text-base capitalize">{partner.partnerType.toLowerCase()}</div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Email</div>
                <div className="text-base">{partner.email}</div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Phone</div>
                <div className="text-base">{partner.phone || '—'}</div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">City</div>
                <div className="text-base">{partner.city || '—'}</div>
              </div>

              <div className="md:col-span-2 space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Address</div>
                <div className="text-base">{partner.address || '—'}</div>
              </div>

              {/* Subscription & numbers section – subtle separation */}
              <div className="md:col-span-2 pt-4 border-t">
                <h3 className="text-lg font-medium mb-4">Subscription & Limits</h3>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Subscription Plan</div>
                <div className="text-base font-medium">
                  {partner.subscriptionPlan || '—'}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Commission Percent</div>
                <div className="text-base font-medium text-emerald-700">
                  {partner.commissionPercent != null ? `${partner.commissionPercent}%` : '—'}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Booking Limit</div>
                <div className="text-base font-medium">
                  {partner.bookingLimit != null ? partner.bookingLimit : 'Unlimited'}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground">Bookings Used</div>
                <div className="text-base font-medium text-amber-700">
                  {partner.bookingsUsed ?? 0}
                </div>
              </div>

              {partner.subscriptionStart && (
                <div className="space-y-1">
                  <div className="text-sm font-medium text-muted-foreground">Subscription Start</div>
                  <div className="text-base">
                    {new Date(partner.subscriptionStart).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              )}

              {partner.subscriptionEnd && (
                <div className="space-y-1">
                  <div className="text-sm font-medium text-muted-foreground">Subscription End</div>
                  <div className="text-base">
                    {new Date(partner.subscriptionEnd).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              )}

            </div>
          </CardContent>
        </Card>
      </div>

      <PartnerActivitiesModal 
        partnerId={id} 
        open={activitiesOpen} 
        onOpenChange={setActivitiesOpen} 
      />
    </div>
  );
}