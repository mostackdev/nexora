import { uploadImage } from "@/lib/cloudinary";
import { AppError } from "@/lib/AppError";

function isHttpUrl(value: string) {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

export async function resolveIconUrl(
  iconUrl?: string | null,
  iconFile?: File | null
): Promise<string> {
  const url = iconUrl?.trim();
  const file = iconFile instanceof File && iconFile.size > 0 ? iconFile : null;

  if (file && url) {
    throw new AppError("Send either an image URL or a file, not both", 400);
  }

  if (file) {
    return uploadImage(file, "nexora/categories");
  }

  if (!url) {
    throw new AppError("Icon image is required", 400);
  }

  if (!isHttpUrl(url)) {
    throw new AppError("Please enter a valid image URL", 400);
  }

  return url;
}