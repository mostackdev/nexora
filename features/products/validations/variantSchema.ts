import { z } from "zod";

export const variantSchema = z
  .object({
    color: z
      .string("Color is required")
      .trim()
      .min(1, "Color is required"),

    colorName: z
      .string("Color  is required")
      .trim()
      .min(1, "Color  is required"),

    size: z
      .string("Size is required")
      .trim()
      .min(1, "Size is required"),

    image: z
      .url("Please enter a valid image URL")
      .optional()
      .or(z.literal("")),

    imageFile: z.instanceof(File).optional(),

    stock: z
      .number("Stock is required")
      .min(0, "Stock cannot be negative"),
  })
  .refine((data) => Boolean(data.imageFile || data.image), {
    message: "Add an image URL or upload a file",
    path: ["image"],
  });

export type VariantFormValues = z.infer<typeof variantSchema>;
