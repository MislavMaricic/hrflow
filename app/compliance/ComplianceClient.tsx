"use client";

import { useState, useTransition } from "react";
import {
  toggleReminder,
  deleteReminder,
  createReminder,
} from "./actions";
import { Plus, X, Check, Trash2, Bell, AlertTriangle } from "lucide-react";

const RECURRING_LABELS: Record<string, string> = {
  MONTHLY: "Mjesečno",
  QUARTERLY: "Kvartalno",
  YEARLY: "Godišnje",
};

type Reminder = {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date;
  completed: boolean;
  recurring: string | null;
};

function ReminderRow({ reminder }: { reminder: Reminder }) {
  const [isPending, startTransition] = useTransition();
  const isOverdue =
    !reminder.completed && new Date(reminder.dueDate) < new Date();
  const isDueSoon =
    !reminder.completed &&
    !isOverdue &&
    new Date(reminder.dueDate) <
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  return (
    <div
      className={`flex items-start gap-4 p-4 rounded-xl border transition-colors ${
        reminder.completed
          ? "border-gray-100 bg-gray-50"
          : isOverdue
          ? "border-red-200 bg-red-50"
          : isDueSoon
          ? "border-amber-200 bg-amber-50"
          : "border-gray-200 bg-white"
      }`}
    >
      <button
        onClick={() =>
          startTransition(() => toggleReminder(reminder.id, reminder.completed))
        }
        disabled={isPending}
        className="mt-0.5 shrink-0"
      >
        {reminder.completed ? (
          <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </div>
        ) : (
          <div
            className={`w-5 h-5 rounded-full border-2 ${
              isOverdue ? "border-red-400" : "border-gray-300"
            }`}
          />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`font-medium text-sm ${
              reminder.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {reminder.title}
          </span>
          {isOverdue && (
            <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
              <AlertTriangle className="w-3 h-3" /> Zakasnilo
            </span>
          )}
          {isDueSoon && (
            <span className="text-xs text-amber-600 font-medium">Uskoro</span>
          )}
          {reminder.recurring && (
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              {RECURRING_LABELS[reminder.recurring] ?? reminder.recurring}
            </span>
          )}
        </div>
        {reminder.description && (
          <p className="text-xs text-gray-500 mt-0.5">{reminder.description}</p>
        )}
        <p className="text-xs text-gray-400 mt-1">
          Rok: {new Date(reminder.dueDate).toLocaleDateString("hr-HR")}
        </p>
      </div>

      <button
        onClick={() => startTransition(() => deleteReminder(reminder.id))}
        disabled={isPending}
        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function AddReminderForm() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await createReminder(formData);
      setOpen(false);
    });
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
      >
        <Plus className="w-4 h-4" />
        Novi rok
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Novi compliance rok</h2>
          <button
            onClick={() => setOpen(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Naziv *
            </label>
            <input
              name="title"
              required
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="npr. Predaja JOPPD obrasca"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Opis
            </label>
            <textarea
              name="description"
              rows={2}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Opcionalni detalji..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Rok *
              </label>
              <input
                name="dueDate"
                type="date"
                required
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Ponavljanje
              </label>
              <select
                name="recurring"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">Jednokratno</option>
                <option value="MONTHLY">Mjesečno</option>
                <option value="QUARTERLY">Kvartalno</option>
                <option value="YEARLY">Godišnje</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
            >
              Odustani
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {isPending ? "Spremanje..." : "Dodaj rok"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ComplianceClient({
  reminders,
}: {
  reminders: Reminder[];
}) {
  const pending = reminders.filter((r) => !r.completed);
  const done = reminders.filter((r) => r.completed);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div />
        <AddReminderForm />
      </div>

      {reminders.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Nema compliance rokova.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {pending.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Aktivni rokovi ({pending.length})
              </h2>
              <div className="space-y-2">
                {pending.map((r) => (
                  <ReminderRow key={r.id} reminder={r} />
                ))}
              </div>
            </div>
          )}
          {done.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Završeni ({done.length})
              </h2>
              <div className="space-y-2">
                {done.map((r) => (
                  <ReminderRow key={r.id} reminder={r} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
