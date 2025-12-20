"use server";

import { prisma } from "../_lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "../_lib/session";

/* ================= CREATE ================= */
export const createContactAction = async (formData: FormData) => {
  const user = await getSession();

  // ✅ DO NOT THROW ERROR
  if (!user) {
    redirect("/login"); // or return silently
  }

  await prisma.contact.create({
    data: {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      userId: user!.id,
    },
  });

  revalidatePath("/contact");
  redirect("/contact");
};

/* ================= UPDATE ================= */
export const updateContactAction = async (formData: FormData) => {
  const user = await getSession();

  if (!user) {
    redirect("/login");
  }

  await prisma.contact.update({
    where: { id: formData.get("id") as string },
    data: {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
    },
  });

  revalidatePath("/contact");
  redirect("/contact");
};

/* ================= DELETE ================= */
export const deleteContactAction = async (formData: FormData) => {
  const user = await getSession();

  if (!user) {
    redirect("/login");
  }

  await prisma.contact.delete({
    where: { id: formData.get("id") as string },
  });

  revalidatePath("/contact");
  redirect("/contact");
};
