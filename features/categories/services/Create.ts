import connectDB from "@/lib/db/connect";
import Category from "@/lib/db/models/Category";
import { AppError } from "@/lib/AppError";
import { resolveIconUrl } from "./ResolveIcon";

export async function createCategory(
  title: string,
  iconUrl?: string | null,
  iconFile?: File | null
) {
  await connectDB();

  const existingCategory = await Category.findOne({ title });
  if (existingCategory) {
    throw new AppError("Category with this title already exists", 400);
  }

  const finalIconUrl = await resolveIconUrl(iconUrl, iconFile);

  const category = await Category.create({ title, iconUrl: finalIconUrl });

  return category;
}