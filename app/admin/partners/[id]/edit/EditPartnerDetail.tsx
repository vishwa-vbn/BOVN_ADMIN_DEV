"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { partnerSchema, PartnerFormData } from "@/lib/schemas/partner";
import { usePartnerQuery } from "@/queries/queries/partners";
import { useUpdatePartner } from "@/queries/mutations/updatePartner";
import AdminPageHeader from "@/app/components/AdminPageHeader";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton"; // ← added
import { Loader2, Save } from "lucide-react";

export default function EditPartnerPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { data: partner, isLoading, error } = usePartnerQuery(params.id);
  const updatePartner = useUpdatePartner();

  const inputClass =
    "border border-gray-300 shadow-none focus-visible:ring-1 focus-visible:ring-gray-300 focus-visible:ring-offset-0";

  const form = useForm<PartnerFormData>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      businessName: "",
      partnerType: "BUSINESS",
      email: "",
      phone: "",
      city: "",
      address: "",
      status: "PENDING",
      subscriptionPlan: "",
      subscriptionStart: "",
      subscriptionEnd: "",
      bookingLimit: "",
      commissionPercent: "",
    },
  });

  // Reset form when partner data is loaded
  React.useEffect(() => {
    if (partner) {
      form.reset({
        businessName: partner.businessName || "",
        partnerType: partner.partnerType || "BUSINESS",
        email: partner.email || "",
        phone: partner.phone || "",
        city: partner.city || "",
        address: partner.address || "",
        status: partner.status || "PENDING",
        subscriptionPlan: partner.subscriptionPlan || "",
        subscriptionStart: partner.subscriptionStart?.slice(0, 10) || "",
        subscriptionEnd: partner.subscriptionEnd?.slice(0, 10) || "",
        bookingLimit: partner.bookingLimit != null ? String(partner.bookingLimit) : "",
        commissionPercent:
          partner.commissionPercent != null ? String(partner.commissionPercent) : "",
      });
    }
  }, [partner, form]);

  const onSubmit = async (data: PartnerFormData) => {
    try {
      await updatePartner.mutateAsync({
        id: params.id,
        data: {
          ...data,
          bookingLimit: data.bookingLimit === "" ? null : Number(data.bookingLimit),
          commissionPercent:
            data.commissionPercent === "" ? null : Number(data.commissionPercent),
        },
      });

      toast.success("Partner updated successfully");
      router.push("/admin/partners");
    } catch {
      toast.error("Failed to update partner");
    }
  };

  // ── Skeleton Loading State ────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="w-full h-full p-10 box-border">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>

        {/* Form Skeleton */}
        <div
          className={`
            h-[90dvh]
            py-10
            px-2
            box-border
            overflow-auto
            [&::-webkit-scrollbar]:hidden
            [-ms-overflow-style:none]
            [scrollbar-width:none]
          `}
        >
          <Card className="shadow-none bg-transparent border-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 11 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-24" /> {/* Label */}
                  <Skeleton className="h-10 w-full" /> {/* Input / Select */}
                  <Skeleton className="h-4 w-40" /> {/* Optional error space */}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !partner) {
    return <div className="p-8 text-red-500">Partner not found</div>;
  }

  return (
    <div className="w-full h-full px-4 py-0 box-border">
      {/* HEADER */}
      <AdminPageHeader
        title="Edit Partner"
        subtitle="Update business and subscription details"
        showBackButton={true}
        backUrl="/admin/partners"
        rightActions={
          <Button
            onClick={form.handleSubmit(onSubmit)}
            disabled={updatePartner.isPending || !form.formState.isDirty}
          >
            {updatePartner.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        }
      />

      {/* FORM */}
      <div
        className={`
          h-[90dvh]
          py-10
          px-4
          box-border
          overflow-auto
          [&::-webkit-scrollbar]:hidden
          [-ms-overflow-style:none]
          [scrollbar-width:none]
        `}
      >
        <Card className="shadow-none bg-transparent border-0">
          <Form {...form}>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Name</FormLabel>
                    <FormControl>
                      <Input {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="partnerType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Partner Type</FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-gray-300"
                      >
                        <option value="BUSINESS">Business</option>
                        <option value="INDIVIDUAL">Individual</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-gray-300"
                      >
                        <option value="PENDING">Pending</option>
                        <option value="APPROVED">Approved</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="SUSPENDED">Suspended</option>
                        <option value="EXPIRED">Expired</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="subscriptionPlan"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subscription Plan</FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className={`
                          w-full border border-gray-300 rounded-md px-3 py-2
                          bg-white shadow-none
                          focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-gray-300
                        `}
                      >
                        <option value="" disabled>
                          Select subscription plan...
                        </option>
                        <option value="Free">Free / Trial</option>
                        <option value="Basic">Basic</option>
                        <option value="Pro">Pro</option>
                        <option value="Enterprise">Enterprise</option>
                        <option value="Custom">Custom</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="subscriptionStart"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subscription Start</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="subscriptionEnd"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subscription End</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bookingLimit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Booking Limit</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        {...field}
                        className={inputClass}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="commissionPercent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Commission %</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        {...field}
                        className={inputClass}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}