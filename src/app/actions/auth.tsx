"use server";

import { prisma } from "@/app/_lib/prisma";
import { redirect } from "next/navigation";
import { setSession, deleteSession } from "../_lib/session";

export type AuthState = {
  error?: string;
};

/* ===================== LOGIN ===================== */
export const loginAction = async (
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const user = await prisma.user.findFirst({
    where: { email, password },
  });

  if (!user) {
    return { error: "Invalid email or password" };
  }

  await setSession({
    id: user.id,
    name: user.name,
    email: user.email,
  });

  redirect("/contact");
};

/* ===================== REGISTER ===================== */
export const registerAction = async (
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> => {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { error: "User already exists" };
  }

  const user = await prisma.user.create({
    data: { name, email, password },
  });

  await setSession({
    id: user.id,
    name: user.name,
    email: user.email,
  });

  redirect("/login");
};

/* ===================== LOGOUT ===================== */
export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};
