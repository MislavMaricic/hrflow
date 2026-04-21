"use client";

import { useTransition } from "react";
import { deleteEmployee, toggleEmployeeStatus } from "./actions";
import { Trash2, ToggleLeft, ToggleRight } from "lucide-react";

export function DeleteEmployeeButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => {
        if (!confirm("Sigurno želiš obrisati zaposlenika?")) return;
        startTransition(() => deleteEmployee(id));
      }}
      disabled={isPending}
      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50"
      title="Obriši"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}

export function ToggleStatusButton({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => toggleEmployeeStatus(id, status))}
      disabled={isPending}
      className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors disabled:opacity-50"
      title={status === "ACTIVE" ? "Deaktiviraj" : "Aktiviraj"}
    >
      {status === "ACTIVE" ? (
        <ToggleRight className="w-4 h-4 text-green-500" />
      ) : (
        <ToggleLeft className="w-4 h-4" />
      )}
    </button>
  );
}
