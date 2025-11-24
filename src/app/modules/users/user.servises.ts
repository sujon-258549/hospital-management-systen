import prisma from "../../utils/prismaClient.js";
import argon2 from "argon2";

const createUserIntoDB = async (payload: any) => {
  if (!payload.password || typeof payload.password !== "string") {
    throw new Error("Password is required and must be a string");
  }

  const hashedPassword = await argon2.hash(payload.password);

  const userData = {
    email: payload.email,
    mobile: payload.mobile,
    password: hashedPassword,
    role: payload.role || "USER",
  };

  const result = await prisma.$transaction(async (transaction) => {
    const createdUser = await transaction.user.create({
      data: userData,
    });

    // ✅ Only create UserInfo if at least name exists

    const createdUserInfo = await transaction.userInfo.create({
      data: {
        mobile: payload.mobile, 
        name: payload.name || "",
        phone: payload.phone || "",
        address: payload.address || "",
        hospitalName: payload.hospitalName || "",
        department: payload.department || "",
        designation: payload.designation || "",
        specialization: payload.specialization || "",
        gender: payload.gender || "",
        bloodGroup: payload.bloodGroup || "",
        religion: payload.religion || "",
        nationality: payload.nationality || "",
        city: payload.city || "",
        profileImage: payload.profileImage || "",
        fatherName: payload.fatherName || "",
        motherName: payload.motherName || "",
        nationalIdNumber: payload.nationalIdNumber || "",
        dateOfBirth: payload.dateOfBirth ? new Date(payload.dateOfBirth) : null,
      },
    });

    return { createdUser, createdUserInfo };
  });

  return result;
};

const getAllUsersFromDB = async () => {
  const users = await prisma.user.findMany();
  return users;
};

export const UserServices = { createUserIntoDB, getAllUsersFromDB };
