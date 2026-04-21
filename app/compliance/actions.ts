"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createReminder(formData: FormData) {
  const dueDateStr = formData.get("dueDate") as string;
  await prisma.complianceReminder.create({
    data: {
      title: formData.get("title") as string,
      description: (formData.get("description") as string) || null,
      dueDate: new Date(dueDateStr),
      recurring: (formData.get("recurring") as string) || null,
    },
  });
  revalidatePath("/compliance");
  revalidatePath("/");
}

export async function toggleReminder(id: string, completed: boolean) {
  await prisma.complianceReminder.update({
    where: { id },
    data: { completed: !completed },
  });
  revalidatePath("/compliance");
  revalidatePath("/");
}

export async function deleteReminder(id: string) {
  await prisma.complianceReminder.delete({ where: { id } });
  revalidatePath("/compliance");
  revalidatePath("/");
}
