import prisma from "../../utils/prismaClient";
const createUserIntoDB = async (payload) => {
    const result = await prisma.user.findMany();
    return result;
};
export const UserServices = { createUserIntoDB };
//# sourceMappingURL=user.servises.js.map