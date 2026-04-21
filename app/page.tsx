import { prisma } from "@/lib/prisma";
import {
  Users,
  CalendarDays,
  CheckSquare,
  Bell,
  TrendingUp,
  Clock,
} from "lucide-react";
import Link from "next/link";

async function getDashboardData() {
  const [
    totalEmployees,
    activeEmployees,
    pendingLeaves,
    approvedLeaves,
    upcomingCompliance,
    recentEmployees,
    pendingOnboarding,
  ] = await Promise.all([
    prisma.employee.count(),
    prisma.employee.count({ where: { status: "ACTIVE" } }),
    prisma.leaveRequest.count({ where: { status: "PENDING" } }),
    prisma.leaveRequest.count({
      where: {
        status: "APPROVED",
        startDate: { gte: new Date() },
      },
    }),
    prisma.complianceReminder.count({
      where: {
        completed: false,
        dueDate: {
          lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      },
    }),
    prisma.employee.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.onboardingTask.count({ where: { completed: false } }),
  ]);

  return {
    totalEmployees,
    activeEmployees,
    pendingLeaves,
    approvedLeaves,
    upcomingCompliance,
    recentEmployees,
    pendingOnboarding,
  };
}

const DEPT_COLORS: Record<string, string> = {
  Marketing: "bg-purple-100 text-purple-700",
  IT: "bg-blue-100 text-blue-700",
  Financije: "bg-green-100 text-green-700",
  Prodaja: "bg-orange-100 text-orange-700",
  HR: "bg-pink-100 text-pink-700",
};

export default async function DashboardPage() {
  const data = await getDashboardData();

  const stats = [
    {
      label: "Ukupno zaposlenika",
      value: data.totalEmployees,
      sub: `${data.activeEmployees} aktivnih`,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
      href: "/zaposlenici",
    },
    {
      label: "Zahtjevi za odmor",
      value: data.pendingLeaves,
      sub: "čekaju odobrenje",
      icon: CalendarDays,
      color: "text-amber-600",
      bg: "bg-amber-50",
      href: "/odmori",
    },
    {
      label: "Odobreni odmori",
      value: data.approvedLeaves,
      sub: "nadolazeći",
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50",
      href: "/odmori",
    },
    {
      label: "Onboarding zadaci",
      value: data.pendingOnboarding,
      sub: "još nije završeno",
      icon: CheckSquare,
      color: "text-violet-600",
      bg: "bg-violet-50",
      href: "/onboarding",
    },
    {
      label: "Nadolazeći rokovi",
      value: data.upcomingCompliance,
      sub: "unutar 30 dana",
      icon: Bell,
      color: "text-red-600",
      bg: "bg-red-50",
      href: "/compliance",
    },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Pregled stanja vaše firme</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
          >
            <div className={`inline-flex p-2 rounded-lg ${stat.bg} mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm font-medium text-gray-700 mt-1">
              {stat.label}
            </div>
            <div className="text-xs text-gray-400 mt-0.5">{stat.sub}</div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <h2 className="font-semibold text-gray-800">Novi zaposlenici</h2>
          </div>
          <Link
            href="/zaposlenici"
            className="text-sm text-blue-600 hover:underline"
          >
            Svi zaposlenici →
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {data.recentEmployees.map((emp) => (
            <div
              key={emp.id}
              className="px-6 py-4 flex items-center justify-between hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                  {emp.firstName[0]}
                  {emp.lastName[0]}
                </div>
                <div>
                  <div className="font-medium text-gray-900 text-sm">
                    {emp.firstName} {emp.lastName}
                  </div>
                  <div className="text-xs text-gray-500">{emp.position}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    DEPT_COLORS[emp.department] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {emp.department}
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    emp.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {emp.status === "ACTIVE" ? "Aktivan" : "Neaktivan"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
