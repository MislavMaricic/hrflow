"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function toggleTask(id: string, completed: boolean) {
  await prisma.onboardingTask.update({
    where: { id },
    data: { completed: !completed },
  });
  revalidatePath("/onboarding");
}

export async function createOnboardingTask(formData: FormData) {
  const dueDateStr = formData.get("dueDate") as string;
  await prisma.onboardingTask.create({
    data: {
      employeeId: formData.get("employeeId") as string,
      title: formData.get("title") as string,
      dueDate: dueDateStr ? new Date(dueDateStr) : null,
    },
  });
  revalidatePath("/onboarding");
}

export async function deleteOnboardingTask(id: string) {
  await prisma.onboardingTask.delete({ where: { id } });
  revalidatePath("/onboarding");
}
