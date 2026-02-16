"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { activitySchema, ActivityInput } from "@/lib/schemas/activity";
import { useCreateActivityMutation } from "@/queries/mutations/createActivity";
import { useUpdateActivityMutation } from "@/queries/mutations/updateActivity";
import ImageKit from "imagekit-javascript";

type ActivityFormModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  partnerId: string;
  activity?: {
    id: string;
    title: string;
    description?: string | null;
    activeTime?: string | null;
    notes?: string | null;
    category?: string | null;
    duration?: string | null;
    price?: number | null;
    imageUrl?: string | null;
    imageId?: string | null;
    status?: "ACTIVE" | "INACTIVE"|"SUSPENDED"|"PENDING";
  } | null;
};

// ── Time Picker Component ────────────────────────────────────────────────
function TimePickerField({
  value,
  onChange,
  placeholder = "Select time",
}: {
  value?: string;
  onChange: (time: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [hours, setHours] = useState(value ? parseInt(value.split(":")[0] || "9") : 9);
  const [minutes, setMinutes] = useState(
    value && value.includes(":") ? parseInt(value.split(":")[1] || "0") : 0,
  );

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  const formattedTime = React.useMemo(() => value || "", [value]);

  const handleConfirm = () => {
    const h = hours.toString().padStart(2, "0");
    const m = minutes.toString().padStart(2, "0");
    onChange(`${h}:${m}`);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className={cn(
            "w-full justify-between text-left font-normal",
            !formattedTime && "text-muted-foreground",
          )}
        >
          {formattedTime || placeholder}
          <Clock className="ml-2 h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-72 p-4" align="start">
        <div className="space-y-4">
          <div className="flex justify-center gap-4 text-2xl font-medium">
            {/* Hours */}
            <div className="flex flex-col items-center">
              <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => setHours((p) => (p + 1) % 24)}>
                ▲
              </Button>
              <div className="py-1 min-w-[3ch] text-center">{displayHours.toString().padStart(2, "0")}</div>
              <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => setHours((p) => (p - 1 + 24) % 24)}>
                ▼
              </Button>
            </div>

            <div className="flex items-center">:</div>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => setMinutes((p) => (p + 15) % 60)}>
                ▲
              </Button>
              <div className="py-1 min-w-[3ch] text-center">{minutes.toString().padStart(2, "0")}</div>
              <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => setMinutes((p) => (p - 15 + 60) % 60)}>
                ▼
              </Button>
            </div>

            {/* AM/PM */}
            <div className="flex flex-col justify-center gap-1 ml-2">
              <Button
                variant={period === "AM" ? "default" : "outline"}
                size="sm"
                className="h-8 text-xs"
                onClick={() => period === "PM" && setHours((h) => h - 12)}
              >
                AM
              </Button>
              <Button
                variant={period === "PM" ? "default" : "outline"}
                size="sm"
                className="h-8 text-xs"
                onClick={() => period === "AM" && setHours((h) => h + 12)}
              >
                PM
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            {["09:00", "10:00", "12:00", "14:00", "16:00", "18:00"].map((t) => (
              <Button
                key={t}
                variant="outline"
                size="sm"
                onClick={() => {
                  onChange(t);
                  setOpen(false);
                }}
              >
                {t}
              </Button>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleConfirm}>
              OK
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function ActivityFormModal({
  open,
  onOpenChange,
  partnerId,
  activity,
}: ActivityFormModalProps) {
  const form = useForm<ActivityInput>({
    resolver: zodResolver(activitySchema),
    defaultValues: {
      title: "",
      description: "",
      activeTime: "",
      notes: "",
      category: "",
      duration: "",
      price: undefined,
      status: "PENDING",
      imageUrl: undefined,
      imageId: undefined,
    },
  });

  const isEditMode = !!activity?.id;

  const createMutation = useCreateActivityMutation(partnerId);
  // Pass possibly undefined — let the hook decide how to handle it
  const updateMutation = useUpdateActivityMutation(partnerId, activity?.id);

  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const getDefaultTimes = () => {
    if (!activity?.activeTime) return { start: "", end: "" };

    const match = activity.activeTime.match(/^(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/);
    if (!match) return { start: "", end: "" };

    return { start: match[1], end: match[2] };
  };

  useEffect(() => {
    if (isEditMode) {
      const { start, end } = getDefaultTimes();

      form.reset({
        title: activity.title ?? "",
        description: activity.description ?? "",
        activeTime: activity.activeTime ?? "",
        notes: activity.notes ?? "",
        category: activity.category ?? "",
        duration: activity.duration ?? "",
        price: activity.price ?? undefined,
        status: activity.status ?? "PENDING",
        imageUrl: activity.imageUrl ?? undefined,
        imageId: activity.imageId ?? undefined,
      });

      form.setValue("activeTimeStart", start);
      form.setValue("activeTimeEnd", end);
    } else {
      form.reset({
        title: "",
        description: "",
        activeTime: "",
        notes: "",
        category: "",
        duration: "",
        price: undefined,
        status: "PENDING",
        imageUrl: undefined,
        imageId: undefined,
        activeTimeStart: "",
        activeTimeEnd: "",
      });
    }
  }, [activity, form, isEditMode]);

  const startTime = form.watch("activeTimeStart");
  const endTime = form.watch("activeTimeEnd");

  useEffect(() => {
    let timeStr = "";
    if (startTime && endTime) {
      timeStr = `${startTime} - ${endTime}`;
    } else if (startTime) {
      timeStr = startTime;
    }
    form.setValue("activeTime", timeStr.trim(), { shouldValidate: true });
  }, [startTime, endTime, form]);

  const handleSubmit = async (values: ActivityInput) => {
    setUploadError(null);

    let finalImageUrl = values.imageUrl;
    let finalImageId = values.imageId;

    if (file) {
      setUploading(true);
      try {
        const authRes = await fetch("/api/imagekit-auth");
        if (!authRes.ok) throw new Error("Failed to get ImageKit auth");

        const { token, expire, signature } = await authRes.json();

        const ik = new ImageKit({
          publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
          urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
        });

        const uploadRes = await ik.upload({
          file,
          fileName: file.name,
          token,
          expire,
          signature,
          publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
        });

        finalImageUrl = `${uploadRes.url}#${uploadRes.fileId}`;
        finalImageId = uploadRes.fileId;
      } catch (err: any) {
        console.error("Image upload error:", err);
        setUploadError(err.message || "Failed to upload image");
        setUploading(false);
        return;
      } finally {
        setUploading(false);
      }
    }

    const payload = {
      ...values,
      imageUrl: finalImageUrl,
      imageId: finalImageId,
    };

    try {
      if (isEditMode && activity?.id) {
        console.log("Updating activity with id:", activity.id);
        await updateMutation.mutateAsync(payload);
        onOpenChange(false);
      } else {
        console.log("Creating new activity");
        await createMutation.mutateAsync(payload);
        onOpenChange(false);
      }
    } catch (err) {
      console.error("Mutation failed:", err);
      setUploadError("Failed to save activity. Check console for details.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] max-h-[92vh] flex flex-col p-0 gap-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b shrink-0">
          <DialogTitle>{isEditMode ? "Edit Activity" : "Add Activity"}</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <Form {...form}>
            <form id="activity-form" onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title *</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2">
                <Label>Active Time</Label>
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-end">
                  <FormField
                    control={form.control}
                    name="activeTimeStart"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs">Start</FormLabel>
                        <FormControl>
                          <TimePickerField
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Start time"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="hidden sm:flex items-center justify-center h-10">
                    <span className="text-muted-foreground">—</span>
                  </div>

                  <FormField
                    control={form.control}
                    name="activeTimeEnd"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs">End</FormLabel>
                        <FormControl>
                          <TimePickerField
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="End time"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <p className="text-xs text-muted-foreground">Example: 09:00 - 17:00</p>
              </div>

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notes</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isEditMode && (
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="ACTIVE">Active</SelectItem>
                          <SelectItem value="INACTIVE">Inactive</SelectItem>
                          <SelectItem value="SUSPENDED">Suspended</SelectItem>
                          <SelectItem value="PENDING">Pending</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Swimming, Yoga" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. 2 hours" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price (USD)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        step="0.01"
                        {...field}
                        value={field.value ?? ""}
                        onChange={(e) =>
                          field.onChange(e.target.value === "" ? undefined : Number(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="image-upload-dummy"
                render={() => (
                  <FormItem>
                    <FormLabel>Activity Picture</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => {
                          setFile(e.target.files?.[0] ?? null);
                          setUploadError(null);
                        }}
                        disabled={uploading}
                      />
                    </FormControl>

                    {file && <p className="text-xs text-muted-foreground mt-1.5">Selected: {file.name}</p>}

                    {!file && activity?.imageUrl && (
                      <div className="mt-3">
                        <img
                          src={activity.imageUrl.split("#")[0] ?? ""}
                          alt="Current activity"
                          className="h-24 w-24 object-cover rounded-md border shadow-sm"
                        />
                      </div>
                    )}

                    {uploadError && <p className="text-sm text-destructive mt-1.5">{uploadError}</p>}
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>

        <div className="shrink-0 border-t bg-background px-6 py-4 sticky z-10">
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={form.formState.isSubmitting || uploading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              form="activity-form"
              disabled={
                form.formState.isSubmitting ||
                uploading ||
                createMutation.isPending ||
                updateMutation.isPending
              }
              className="min-w-[140px]"
            >
              {uploading
                ? "Uploading image..."
                : form.formState.isSubmitting || createMutation.isPending || updateMutation.isPending
                  ? "Saving..."
                  : isEditMode
                    ? "Update Activity"
                    : "Create Activity"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}