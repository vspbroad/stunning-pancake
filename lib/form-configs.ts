// lib/form-configs.ts
import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type FormConfig = {
  table: string;
  sheetName: string;
  bucket?: string;
  schema?: any; // Optional if you later add zod schema
};

export const formConfigs: Record<string, FormConfig> = {
  loginForm: {
    table: "login_submissions",
    sheetName: "Login",
    bucket: "uploads",
    schema: loginFormSchema,
  },
};

export type FormId = keyof typeof formConfigs;
