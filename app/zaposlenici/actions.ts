"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createEmployee(formData: FormData) {
  const startDateStr = formData.get("startDate") as string;

  await prisma.employee.create({
    data: {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      position: formData.get("position") as string,
      department: formData.get("department") as string,
      startDate: new Date(startDateStr),
      phone: (formData.get("phone") as string) || null,
      oib: (formData.get("oib") as string) || null,
    },
  });

  revalidatePath("/zaposlenici");
  revalidatePath("/");
}

export async function deleteEmployee(id: string) {
  await prisma.employee.delete({ where: { id } });
  revalidatePath("/zaposlenici");
  revalidatePath("/");
}

export async function toggleEmployeeStatus(id: string, currentStatus: string) {
  await prisma.employee.update({
    where: { id },
    data: { status: currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE" },
  });
  revalidatePath("/zaposlenici");
  revalidatePath("/");
}
