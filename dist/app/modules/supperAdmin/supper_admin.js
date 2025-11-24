// import { v4 as uuidv4 } from "uuid";
// import argon2 from "argon2";
// import prisma from "../../utils/prismaClient";
export {};
// async function main() {
//   const superAdminEmail = "superadmin@hospital.com";
//   // Check if Super Admin already exists
//   const existing = await prisma.user.findUnique({
//     where: { email: superAdminEmail },
//   });
//   if (existing) {
//     console.log("Super Admin already exists");
//     return;
//   }
//   // Hash password
//   const hashedPassword = await argon2.hash("password");
//   // Create Super Admin
// }
// main()
//   .catch((e) => {
//     console.error(e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
//# sourceMappingURL=supper_admin.js.map