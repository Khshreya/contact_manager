import { prisma } from "@/app/_lib/prisma";

export const getContacts = async (userId: string) => {
  return prisma.contact.findMany({
    where: { userId },
    orderBy: {
      id: "desc",
    },
  });
};

export const getContactsById = async (id: string) => {
  return prisma.contact.findUnique({
    where: { id },
  });
};
