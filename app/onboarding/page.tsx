import { prisma } from "@/lib/prisma";
import { CheckSquare } from "lucide-react";
import OnboardingClient from "./OnboardingClient";

export default async function OnboardingPage() {
  const employees = await prisma.employee.findMany({
    where: {
      onboardingTasks: { some: {} },
    },
    include: {
      onboardingTasks: {
        orderBy: { order: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const totalTasks = employees.reduce(
    (sum, e) => sum + e.onboardingTasks.length,
    0
  );
  const doneTasks = employees.reduce(
    (sum, e) => sum + e.onboardingTasks.filter((t) => t.completed).length,
    0
  );

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Onboarding</h1>
          <p className="text-gray-500 mt-1">
            {doneTasks}/{totalTasks} zadataka završeno · {employees.length}{" "}
            zaposlenika u procesu
          </p>
        </div>
      </div>

      {employees.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">
            Nema aktivnih onboarding procesa.
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Onboarding zadaci se dodaju automatski pri kreiranju novog zaposlenika
            ili ručno ovdje.
          </p>
        </div>
      ) : (
        <OnboardingClient employees={employees} />
      )}
    </div>
  );
}
