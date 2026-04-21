import { prisma } from "@/lib/prisma";
import { CalendarDays } from "lucide-react";
import AddLeaveForm from "./AddLeaveForm";
import { LeaveStatusButtons } from "./LeaveActions";

const TYPE_LABELS: Record<string, string> = {
  GODISNJI: "Godišnji odmor",
  BOLOVANJE: "Bolovanje",
  SLOBODAN_DAN: "Slobodan dan",
  RODILJNI: "Rodiljni dopust",
  OSTALO: "Ostalo",
};

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  APPROVED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Na čekanju",
  APPROVED: "Odobreno",
  REJECTED: "Odbijeno",
};

export default async function OdmoriPage() {
  const [leaveRequests, employees] = await Promise.all([
    prisma.leaveRequest.findMany({
      orderBy: { createdAt: "desc" },
      include: { employee: true },
    }),
    prisma.employee.findMany({
      where: { status: "ACTIVE" },
      orderBy: { firstName: "asc" },
    }),
  ]);

  const pending = leaveRequests.filter((l) => l.status === "PENDING").length;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Godišnji odmori</h1>
          <p className="text-gray-500 mt-1">
            {pending} zahtjeva čeka odobrenje · {leaveRequests.length} ukupno
          </p>
        </div>
        <AddLeaveForm employees={employees} />
      </div>

      {leaveRequests.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <CalendarDays className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Nema zahtjeva za odsutnost.</p>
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
                  Vrsta
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Razdoblje
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Dana
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Status
                </th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {leaveRequests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-xs shrink-0">
                        {req.employee.firstName[0]}
                        {req.employee.lastName[0]}
                      </div>
                      <div className="font-medium text-gray-900 text-sm">
                        {req.employee.firstName} {req.employee.lastName}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {TYPE_LABELS[req.type] ?? req.type}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {new Date(req.startDate).toLocaleDateString("hr-HR")} –{" "}
                    {new Date(req.endDate).toLocaleDateString("hr-HR")}
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-semibold text-gray-900">
                      {req.days}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        STATUS_STYLES[req.status] ?? "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {STATUS_LABELS[req.status] ?? req.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <LeaveStatusButtons id={req.id} status={req.status} />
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
