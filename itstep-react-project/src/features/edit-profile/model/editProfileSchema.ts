import { z } from "zod";

export const languageOptions = [
  { value: "uk", label: "Українська" },
  { value: "en", label: "Англійська" },
  { value: "de", label: "Німецька" },
  { value: "pl", label: "Польська" },
  { value: "fr", label: "Французька" },
  { value: "es", label: "Іспанська" },
];

export const editProfileSchema = z.object({
  fullName: z.string().min(1, "ПІБ обов'язкове"),
  specialty: z.string().min(1, "Спеціальність обов'язкова"),
  city: z.string().min(1, "Місто обов'язкове"),
  email: z
    .string()
    .min(1, "Електронна пошта обов'язкова")
    .email("Введіть коректну електронну пошту"),
  phones: z.array(
    z.object({
      number: z.string().min(1, "Номер телефону обов'язковий"),
    }),
  ),
  languages: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
      }),
    )
    .min(1, "Оберіть хоча б одну мову"),
  socials: z.array(
    z.object({
      name: z.string().min(1, "Назва обов'язкова"),
      url: z
        .string()
        .min(1, "Посилання обов'язкове")
        .url("Введіть коректне посилання, наприклад https://instagram.com"),
    }),
  ),
});

export type EditProfileFormValues = z.infer<typeof editProfileSchema>;
