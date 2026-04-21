import { prisma } from "@/lib/prisma";
import { Users, Mail, Phone } from "lucide-react";
import AddEmployeeForm from "./AddEmployeeForm";
import { DeleteEmployeeButton, ToggleStatusButton } from "./EmployeeActions";

const DEPT_COLORS: Record<string, string> = {
  Marketing: "bg-purple-100 text-purple-700",
  IT: "bg-blue-100 text-blue-700",
  Financije: "bg-green-100 text-green-700",
  Prodaja: "bg-orange-100 text-orange-700",
  HR: "bg-pink-100 text-pink-700",
  Operacije: "bg-cyan-100 text-cyan-700",
  Ostalo: "bg-gray-100 text-gray-600",
};

export default async function ZaposleniciPage() {
  const employees = await prisma.employee.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { leaveRequests: true, documents: true },
      },
    },
  });

  const active = employees.filter((e) => e.status === "ACTIVE").length;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Zaposlenici</h1>
          <p className="text-gray-500 mt-1">
            {active} aktivnih od ukupno {employees.length} zaposlenika
          </p>
        </div>
        <AddEmployeeForm />
      </div>

      {employees.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Nema zaposlenika. Dodaj prvog!</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Zaposlenik
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Odjel
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">
                  Kontakt
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden lg:table-cell">
                  Početak rada
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Status
                </th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                        {emp.firstName[0]}
                        {emp.lastName[0]}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 text-sm">
                          {emp.firstName} {emp.lastName}
                        </div>
                        <div className="text-xs text-gray-500">
                          {emp.position}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        DEPT_COLORS[emp.department] ??
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {emp.department}
                    </span>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Mail className="w-3 h-3" />
                        {emp.email}
                      </div>
                      {emp.phone && (
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <Phone className="w-3 h-3" />
                          {emp.phone}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <div className="text-sm text-gray-600">
                      {new Date(emp.startDate).toLocaleDateString("hr-HR")}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        emp.status === "ACTIVE"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {emp.status === "ACTIVE" ? "Aktivan" : "Neaktivan"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1 justify-end">
                      <ToggleStatusButton id={emp.id} status={emp.status} />
                      <DeleteEmployeeButton id={emp.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
