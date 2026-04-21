"use client";

import { useTransition } from "react";
import { updateLeaveStatus, deleteLeaveRequest } from "./actions";
import { Check, X, Trash2 } from "lucide-react";

export function LeaveStatusButtons({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const [isPending, startTransition] = useTransition();

  if (status !== "PENDING") {
    return (
      <div className="flex items-center gap-1">
        <button
          onClick={() => startTransition(() => deleteLeaveRequest(id))}
          disabled={isPending}
          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => startTransition(() => updateLeaveStatus(id, "APPROVED"))}
        disabled={isPending}
        className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
        title="Odobri"
      >
        <Check className="w-4 h-4" />
      </button>
      <button
        onClick={() => startTransition(() => updateLeaveStatus(id, "REJECTED"))}
        disabled={isPending}
        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
        title="Odbij"
      >
        <X className="w-4 h-4" />
      </button>
      <button
        onClick={() => {
          if (!confirm("Obriši zahtjev?")) return;
          startTransition(() => deleteLeaveRequest(id));
        }}
        disabled={isPending}
        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
        title="Obriši"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
