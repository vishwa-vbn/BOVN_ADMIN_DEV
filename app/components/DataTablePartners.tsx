"use client";

import * as React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  VisibilityState,
  useReactTable,
} from "@tanstack/react-table";

import {
  ArrowUpDown,
  SearchX,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { cn } from "@/lib/utils";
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
} from "@/components/ui/alert-dialog";
import { toast } from "sonner"; // assuming you're using sonner for toasts

export type Partner = {
  id: string;
  businessName: string;
  email: string;
  status: string;
  subscriptionStart: string;
};

export const columns: ColumnDef<Partner>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "businessName",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="px-0 font-semibold dark:text-gray-200"
      >
        Business Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="font-medium dark:text-gray-100">
        {row.getValue("businessName")}
      </div>
    ),
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="px-0 font-semibold dark:text-gray-200"
      >
        Email
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="dark:text-gray-300">{row.getValue("email")}</span>
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="px-0 font-semibold dark:text-gray-200"
      >
        Status
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const status = (row.getValue("status") as string).toLowerCase();
      return (
        <div
          className={cn(
            "inline-flex items-center rounded-[5px] px-2.5 py-0.5 text-xs font-medium",
            status === "active" &&
              "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400",
            status === "pending" &&
              "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400",
            status === "inactive" &&
              "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400"
          )}
        >
          {row.getValue("status")}
        </div>
      );
    },
  },
  {
    accessorKey: "subscriptionStart",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="px-0 font-semibold dark:text-gray-200"
      >
        Joined
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="dark:text-gray-300">
        {row.getValue("subscriptionStart")}
      </span>
    ),
  },
  {
    id: "actions",
    header: () => (
      <span className="font-semibold dark:text-gray-200">Actions</span>
    ),
    cell: ({ row }) => {
      const partner = row.original;
      const [isDeleting, setIsDeleting] = React.useState(false);

      const handleDelete = async () => {
        setIsDeleting(true);
        try {
          const res = await fetch(`/api/partners/${partner.id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            credentials: "include", // if you use auth cookies/sessions
          });

          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.error || "Failed to delete partner");
          }

          toast.success("Partner deleted successfully");
          // Optional: trigger refetch or remove row optimistically
          window.location.reload(); // simple refresh for now
          // Better: use react-query invalidateQueries(['partners'])
        } catch (err: any) {
          toast.error(err.message || "Failed to delete partner");
        } finally {
          setIsDeleting(false);
        }
      };

      return (
        <div className="flex items-center gap-3">
          {/* View */}
          <Link
            href={`/admin/partners/${partner.id}`}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition"
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </Link>

          {/* Edit */}
          <Link
            href={`/admin/partners/${partner.id}/edit`}
            className="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300 transition"
            title="Edit Partner"
          >
            <Pencil className="h-4 w-4" />
          </Link>

          {/* Delete with confirmation */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button
                className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition"
                title="Delete Partner"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Partner?</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete{" "}
                  <span className="font-medium">{partner.businessName}</span>?
                  <br />
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white"
                  disabled={isDeleting}
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      );
    },
  },
];

interface DataTablePartnersProps {
  data: Partner[];
  searchTerm: string;
}

export function DataTablePartners({ data, searchTerm }: DataTablePartnersProps) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  // Manual global search
  const filteredData = React.useMemo(() => {
    if (!searchTerm) return data;

    const term = searchTerm.toLowerCase();
    return data.filter((partner) =>
      partner.businessName.toLowerCase().includes(term) ||
      partner.email.toLowerCase().includes(term) ||
      partner.status.toLowerCase().includes(term)
    );
  }, [data, searchTerm]);

  const table = useReactTable({
    data: filteredData,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full space-y-4">
      <div className="rounded-[5px] border bg-card shadow-sm overflow-hidden dark:border-gray-800 dark:bg-gray-900">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="border-b bg-muted/40 dark:bg-gray-800 dark:border-gray-700"
              >
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-12 px-6 text-muted-foreground dark:text-gray-400"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b last:border-b-0 hover:bg-muted/40 dark:border-gray-800 dark:hover:bg-gray-800/60"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="px-6 py-4 text-sm dark:text-gray-200"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-64 text-center text-muted-foreground dark:text-gray-400"
                >
                  <div className="flex flex-col items-center gap-3">
                    <SearchX className="h-10 w-10 opacity-60" />
                    <p className="text-base font-medium">No partners found</p>
                    <p className="text-sm">Try a different search term</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-2 text-sm dark:text-gray-400">
        <div>
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="rounded-[5px]"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            className="rounded-[5px]"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}