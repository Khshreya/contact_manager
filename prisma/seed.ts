import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1️⃣ Create User
  const user = await prisma.user.create({
    data: {
      name: "Shreya",
      email: "shreya@gmail.com",
      password: "123", // later we will hash this
    },
  });

  // 2️⃣ Create Contacts linked to User
  await prisma.contact.createMany({
    data: [
      {
        name: "Vijetha Shetty",
        email: "vijetha@gmail.com",
        userId: user.id,
      },
      {
        name: "Test Contact",
        email: "test@gmail.com",
        userId: user.id,
      },
    ],
  });

  console.log("✅ Seed data inserted successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
