import dotenv from "dotenv";
import path from "path";
import argon2 from "argon2";
import prisma from "../../utils/prismaClient.js";

// Load environment variables
dotenv.config({ path: path.join(process.cwd(), ".env") });

type AdminRole = "SUPER_ADMIN" | "ADMIN";

interface AdminConfig {
  email: string;
  mobile: string;
  password: string;
  role: AdminRole;
  name?: string;
}

async function createAdmin(config: AdminConfig) {
  const { email, mobile, password, role, name } = config;

  // Check if admin already exists
  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { mobile }],
    },
  });

  if (existing) {
    console.log(`⚠️  ${role} with email ${email} or mobile ${mobile} already exists`);
    return existing;
  }

  // Hash password
  const hashedPassword = await argon2.hash(password);

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      email,
      mobile,
      password: hashedPassword,
      role,
    },
  });

  // Create user info if name is provided
  if (name) {
    await prisma.userInfo.create({
      data: {
        mobile: mobile as string,
        name,
      },
    });
  }

  console.log(`✅ ${role} created successfully:`);
  console.log(`   Email: ${email}`);
  console.log(`   Mobile: ${mobile}`);
  console.log(`   Role: ${role}`);
  if (name) console.log(`   Name: ${name}`);

  return admin;
}

async function main() {
  const role = (process.env.ADMIN_ROLE as AdminRole) || "SUPER_ADMIN";
  const email = process.env.ADMIN_EMAIL || "superadmin@hospital.com";
  const mobile = process.env.ADMIN_MOBILE || "0000000000";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const name = process.env.ADMIN_NAME;

  await createAdmin({
    email,
    mobile,
    password,
    role,
    ...(name && { name }),
  });
}

main()
  .catch((e) => {
    console.error("❌ Error creating admin:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
