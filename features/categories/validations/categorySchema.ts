import { z } from "zod";

function hasImageExtension(url: string) {
  try {
    return /\.(jpe?g|png|webp|svg)$/i.test(new URL(url).pathname);
  } catch {
    return false;
  }
}

export const categorySchema = z
  .object({
    title: z.string().trim().min(1, "Title is required"),

    iconUrl: z
      .url("Please enter a valid image URL")
      .refine(hasImageExtension, "The link must end with .jpg, .png, .webp or .svg")
      .optional()
      .or(z.literal("")),

    iconFile: z.instanceof(File).optional(),
  })
  .refine((data) => Boolean(data.iconFile || data.iconUrl), {
    message: "Add an image URL or upload a file",
    path: ["iconUrl"],
  });

export type CategoryFormValues = z.infer<typeof categorySchema>;