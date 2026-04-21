import { prisma } from "@/lib/prisma";
import ComplianceClient from "./ComplianceClient";

export default async function CompliancePage() {
  const reminders = await prisma.complianceReminder.findMany({
    orderBy: [{ completed: "asc" }, { dueDate: "asc" }],
  });

  const overdue = reminders.filter(
    (r) => !r.completed && new Date(r.dueDate) < new Date()
  ).length;

  const upcoming = reminders.filter(
    (r) =>
      !r.completed &&
      new Date(r.dueDate) >= new Date() &&
      new Date(r.dueDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  ).length;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Compliance rokovi</h1>
        <div className="flex gap-4 mt-2">
          {overdue > 0 && (
            <span className="text-sm text-red-600 font-medium">
              {overdue} zakasnjelih
            </span>
          )}
          <span className="text-sm text-gray-500">
            {upcoming} rokova u sljedećih 30 dana
          </span>
        </div>
      </div>
      <ComplianceClient reminders={reminders} />
    </div>
  );
}
