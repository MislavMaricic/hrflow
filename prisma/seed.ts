import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  const employees = await prisma.employee.createMany({
    data: [
      {
        firstName: "Ana",
        lastName: "Kovačić",
        email: "ana.kovacic@firma.hr",
        position: "Voditeljica marketinga",
        department: "Marketing",
        startDate: new Date("2022-03-15"),
        phone: "+385 91 234 5678",
        oib: "12345678901",
      },
      {
        firstName: "Marko",
        lastName: "Horvat",
        email: "marko.horvat@firma.hr",
        position: "Full Stack Developer",
        department: "IT",
        startDate: new Date("2021-06-01"),
        phone: "+385 98 765 4321",
        oib: "98765432109",
      },
      {
        firstName: "Ivana",
        lastName: "Perić",
        email: "ivana.peric@firma.hr",
        position: "Računovotkinja",
        department: "Financije",
        startDate: new Date("2020-01-10"),
        phone: "+385 95 111 2233",
        oib: "11223344556",
      },
      {
        firstName: "Tomislav",
        lastName: "Novak",
        email: "tomislav.novak@firma.hr",
        position: "Sales Manager",
        department: "Prodaja",
        startDate: new Date("2023-09-01"),
        status: "ACTIVE",
        oib: "55667788990",
      },
    ],
  });

  console.log(`Kreirano ${employees.count} zaposlenika`);

  const allEmployees = await prisma.employee.findMany();

  await prisma.leaveRequest.createMany({
    data: [
      {
        employeeId: allEmployees[0].id,
        type: "GODISNJI",
        startDate: new Date("2026-07-14"),
        endDate: new Date("2026-07-25"),
        days: 10,
        reason: "Ljetni odmor",
        status: "APPROVED",
      },
      {
        employeeId: allEmployees[1].id,
        type: "GODISNJI",
        startDate: new Date("2026-08-04"),
        endDate: new Date("2026-08-08"),
        days: 5,
        reason: "Obiteljski odmor",
        status: "PENDING",
      },
      {
        employeeId: allEmployees[2].id,
        type: "BOLOVANJE",
        startDate: new Date("2026-04-10"),
        endDate: new Date("2026-04-14"),
        days: 5,
        reason: "Bolest",
        status: "APPROVED",
      },
    ],
  });

  await prisma.onboardingTask.createMany({
    data: [
      {
        employeeId: allEmployees[3].id,
        title: "Potpisan ugovor o radu",
        completed: true,
        order: 1,
      },
      {
        employeeId: allEmployees[3].id,
        title: "Kreiran email račun",
        completed: true,
        order: 2,
      },
      {
        employeeId: allEmployees[3].id,
        title: "Uvođenje u tim i procese",
        completed: false,
        order: 3,
        dueDate: new Date("2026-04-25"),
      },
      {
        employeeId: allEmployees[3].id,
        title: "Prijava na mirovinsko i zdravstveno osiguranje",
        completed: false,
        order: 4,
        dueDate: new Date("2026-04-23"),
      },
      {
        employeeId: allEmployees[3].id,
        title: "Uspostava bankovnog računa za isplatu plaće",
        completed: false,
        order: 5,
        dueDate: new Date("2026-04-30"),
      },
    ],
  });

  await prisma.complianceReminder.createMany({
    data: [
      {
        title: "Prijava poreza na dohodak",
        description: "Godišnja porezna prijava za sve zaposlenike",
        dueDate: new Date("2026-02-28"),
        completed: true,
        recurring: "YEARLY",
      },
      {
        title: "Isplata plaće",
        description: "Redovna isplata plaće za tekući mjesec",
        dueDate: new Date("2026-04-30"),
        completed: false,
        recurring: "MONTHLY",
      },
      {
        title: "Kvartalni JOPPD obrazac",
        description: "Predaja JOPPD obrasca za Q1",
        dueDate: new Date("2026-04-30"),
        completed: false,
        recurring: "QUARTERLY",
      },
    ],
  });

  console.log("Seed završen uspješno!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
