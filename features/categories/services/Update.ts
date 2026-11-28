import connectDB from "@/lib/db/connect";
import Category from "@/lib/db/models/Category";
import { AppError } from "@/lib/AppError";
import { resolveIconUrl } from "./ResolveIcon";

export async function updateCategory(
  id: string,
  title: string,
  iconUrl?: string | null,
  iconFile?: File | null
) {
  await connectDB();

  const category = await Category.findById(id);
  if (!category) {
    throw new AppError("Category not found", 404);
  }

  const finalIconUrl = await resolveIconUrl(iconUrl, iconFile);

  category.title = title;
  category.iconUrl = finalIconUrl;
  await category.save();

  return category;
}