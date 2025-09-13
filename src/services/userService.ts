import type { User } from "@/types";

export const getUserByEmailAndPassword = async (
  email: string,
  password: string
): Promise<User> => {
  console.log("Resieve email and password", email, password);

  return await new Promise<User>((resolve) =>
    setTimeout(() => {
      resolve({
        firstName: "Viraj",
        middleName: "",
        lastName: "Mathur",
        email: "viraj.mathur01@telusinternational.com",
        role: "employee",
        accessToken: "access-token",
      });
    }, 1000)
  );
};
