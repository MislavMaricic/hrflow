"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createLeaveRequest(formData: FormData) {
  const startDate = new Date(formData.get("startDate") as string);
  const endDate = new Date(formData.get("endDate") as string);
  const diffTime = endDate.getTime() - startDate.getTime();
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

  await prisma.leaveRequest.create({
    data: {
      employeeId: formData.get("employeeId") as string,
      type: formData.get("type") as string,
      startDate,
      endDate,
      days,
      reason: (formData.get("reason") as string) || null,
    },
  });

  revalidatePath("/odmori");
  revalidatePath("/");
}

export async function updateLeaveStatus(id: string, status: "APPROVED" | "REJECTED") {
  await prisma.leaveRequest.update({ where: { id }, data: { status } });
  revalidatePath("/odmori");
  revalidatePath("/");
}

export async function deleteLeaveRequest(id: string) {
  await prisma.leaveRequest.delete({ where: { id } });
  revalidatePath("/odmori");
  revalidatePath("/");
}
