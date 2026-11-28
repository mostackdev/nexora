import { v2 as cloudinary } from "cloudinary";
import { AppError } from "@/lib/AppError";

// Reads CLOUDINARY_URL from .env.local automatically
cloudinary.config({ secure: true });

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function uploadImage(
  file: File,
  folder = "nexora"
): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new AppError("Only JPG, PNG, WebP or SVG images are allowed", 400);
  }

  if (file.size > MAX_SIZE) {
    throw new AppError("Image must be 2MB or smaller", 400);
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

  try {
    const result = await cloudinary.uploader.upload(dataUri, {
      folder,
      resource_type: "image",
    });
    return result.secure_url;
  } catch {
    throw new AppError("Image upload failed", 502);
  }
}