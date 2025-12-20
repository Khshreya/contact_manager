"use server";

import { prisma } from "../_lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "../_lib/session";

/* ================= CREATE ================= */
export const createContactAction = async (formData: FormData) => {
  const user = await getSession();
  if (!user) throw new Error("Unauthorized");

  await prisma.contact.create({
    data: {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      userId: user.id,
    },
  });

  revalidatePath("/contact");
  redirect("/contact"); //  GO TO CONTACT PAGE
};

/* ================= UPDATE ================= */
export const updateContactAction = async (formData: FormData) => {
  await prisma.contact.update({
    where: { id: formData.get("id") as string },
    data: {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
    },
  });

  revalidatePath("/contact");
  redirect("/contact"); //  GO TO CONTACT PAGE
};

/* ================= DELETE ================= */
export const deleteContactAction = async (formData: FormData) => {
  await prisma.contact.delete({
    where: { id: formData.get("id") as string },
  });

  revalidatePath("/contact");
  redirect("/contact"); //  GO TO CONTACT PAGE
};
