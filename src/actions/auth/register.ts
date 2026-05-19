"use server";

import { z } from "zod";

import { db } from "@/shared/lib/db";

const RegisterSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const registerUser = async (data: z.infer<typeof RegisterSchema>) => {
  const validated = RegisterSchema.safeParse(data);
  if (!validated.success) {
    return { error: validated.error.errors[0].message };
  }

  const { name, email, password } = validated.data;

  try {
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { error: "Email is already registered!" };
    }

    const newUser = await db.user.create({
      data: {
        name,
        email,
        hashedPassword: password, // NextAuth credentials provider compares directly with this field
      },
    });

    return { res: { name: newUser.name, email: newUser.email } };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Something went wrong during registration.";
    return { error: errorMessage };
  }
};
