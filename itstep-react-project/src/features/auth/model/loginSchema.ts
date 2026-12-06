import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Невірний формат пошти").min(1, "E-mail обов'язковий"),
  password: z
    .string()
    .min(1, "Пароль обов'язковий")
    .min(8, "Пароль має бути не менше 8 символів"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
