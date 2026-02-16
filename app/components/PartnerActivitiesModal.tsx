'use client';

import * as React from "react";
import { useState } from 'react';
import { useActivitiesQuery } from '@/queries/queries/activities';
import { useDeleteActivityMutation } from '@/queries/mutations/deleteActivity';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2 } from 'lucide-react';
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
import ActivityFormModal from './ActivityFormModal';

type Activity = {
  id: string;
  title: string;
  description: string | null;
  activeTime: string | null;
  notes: string | null;
  imageUrl: string | null;
  imageId: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  category: string | null;
  duration: string | null;
  price: number | null;
};

interface PartnerActivitiesModalProps {
  partnerId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PartnerActivitiesModal({
  partnerId,
  open,
  onOpenChange,
}: PartnerActivitiesModalProps) {
  const { data: activities = [], isLoading } = useActivitiesQuery(partnerId);

  const [formOpen, setFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);

  const deleteMutation = useDeleteActivityMutation(partnerId);

  const handleAddNew = () => {
    setEditingActivity(null);
    setFormOpen(true);
  };

  const handleEdit = (activity: Activity) => {
    setEditingActivity(activity);
    setFormOpen(true);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-0">
          <DialogHeader className="px-6 pt-6 pb-4 border-b">
            <DialogTitle className="text-xl">Partner Activities</DialogTitle>
          </DialogHeader>

          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium">Activities List</h3>
              <Button onClick={handleAddNew}>+ Add New Activity</Button>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : activities.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No activities found. Click "Add New Activity" to create one.
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[220px]">Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[140px] text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activities.map((activity) => (
                      <TableRow key={activity.id} className="hover:bg-muted/40">
                        <TableCell className="font-medium">{activity.title}</TableCell>
                        <TableCell>{activity.category || '—'}</TableCell>
                        <TableCell>{activity.duration || '—'}</TableCell>
                        <TableCell>
                          {activity.price != null ? `$${activity.price.toFixed(2)}` : '—'}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={activity.status === 'ACTIVE' ? 'default' : 'secondary'}
                            className={
                              activity.status === 'ACTIVE'
                                ? 'bg-green-600 hover:bg-green-600'
                                : 'bg-gray-500 hover:bg-gray-500'
                            }
                          >
                            {activity.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEdit(activity)}
                              title="Edit activity (including status)"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>

                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" title="Delete activity">
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Activity?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This will permanently delete "{activity.title}". This action
                                    cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => deleteMutation.mutate(activity.id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit / Create Modal */}
      <ActivityFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        partnerId={partnerId}
        activity={editingActivity ?? undefined}
      />
    </>
  );
}