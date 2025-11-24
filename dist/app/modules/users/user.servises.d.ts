type CreateUserPayload = {
    email: string;
    name?: string;
    password?: string;
};
export declare const UserServices: {
    createUserIntoDB: (payload: CreateUserPayload) => Promise<{
        id: number;
        email: string;
        name: string | null;
        password: string | null;
    }[]>;
};
export {};
//# sourceMappingURL=user.servises.d.ts.map