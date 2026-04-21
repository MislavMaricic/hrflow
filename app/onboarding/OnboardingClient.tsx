"use client";

import { useTransition, useState } from "react";
import { toggleTask, createOnboardingTask, deleteOnboardingTask } from "./actions";
import { Check, Square, Trash2, Plus, X, ChevronDown, ChevronRight } from "lucide-react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  dueDate: Date | null;
};

type Employee = {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  onboardingTasks: Task[];
};

function TaskRow({ task }: { task: Task }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-3 py-2.5 px-3 hover:bg-gray-50 rounded-lg group">
      <button
        onClick={() => startTransition(() => toggleTask(task.id, task.completed))}
        disabled={isPending}
        className="shrink-0 text-gray-400 hover:text-blue-600 disabled:opacity-50"
      >
        {task.completed ? (
          <Check className="w-4 h-4 text-green-500" />
        ) : (
          <Square className="w-4 h-4" />
        )}
      </button>
      <span
        className={`flex-1 text-sm ${
          task.completed ? "line-through text-gray-400" : "text-gray-700"
        }`}
      >
        {task.title}
      </span>
      {task.dueDate && !task.completed && (
        <span
          className={`text-xs ${
            new Date(task.dueDate) < new Date()
              ? "text-red-500 font-medium"
              : "text-gray-400"
          }`}
        >
          {new Date(task.dueDate).toLocaleDateString("hr-HR")}
        </span>
      )}
      <button
        onClick={() => startTransition(() => deleteOnboardingTask(task.id))}
        disabled={isPending}
        className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-opacity"
      >
        <Trash2 className="w-3 h-3" />
      </button>
    </div>
  );
}

function AddTaskForm({ employeeId }: { employeeId: string }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("employeeId", employeeId);
    startTransition(async () => {
      await createOnboardingTask(formData);
      setOpen(false);
    });
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 px-3 py-1.5"
      >
        <Plus className="w-3 h-3" /> Dodaj zadatak
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="px-3 py-2 flex gap-2">
      <input
        name="title"
        required
        autoFocus
        placeholder="Naziv zadatka..."
        className="flex-1 border border-gray-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        name="dueDate"
        type="date"
        className="border border-gray-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        disabled={isPending}
        className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        <Check className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="px-3 py-1.5 border border-gray-200 text-sm rounded-md hover:bg-gray-50"
      >
        <X className="w-4 h-4" />
      </button>
    </form>
  );
}

function EmployeeOnboarding({ employee }: { employee: Employee }) {
  const [collapsed, setCollapsed] = useState(false);
  const total = employee.onboardingTasks.length;
  const done = employee.onboardingTasks.filter((t) => t.completed).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white font-semibold text-xs">
            {employee.firstName[0]}
            {employee.lastName[0]}
          </div>
          <div className="text-left">
            <div className="font-medium text-gray-900 text-sm">
              {employee.firstName} {employee.lastName}
            </div>
            <div className="text-xs text-gray-500">{employee.position}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs text-gray-500">
              {done}/{total} zadataka
            </div>
            <div className="text-xs font-semibold text-gray-700">{pct}%</div>
          </div>
          <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </button>

      {!collapsed && (
        <div className="border-t border-gray-100 px-3 py-2">
          {employee.onboardingTasks.map((task) => (
            <TaskRow key={task.id} task={task} />
          ))}
          <AddTaskForm employeeId={employee.id} />
        </div>
      )}
    </div>
  );
}

export default function OnboardingClient({ employees }: { employees: Employee[] }) {
  return (
    <div className="space-y-4">
      {employees.map((emp) => (
        <EmployeeOnboarding key={emp.id} employee={emp} />
      ))}
    </div>
  );
}
