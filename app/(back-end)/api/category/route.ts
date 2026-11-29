import { NextResponse } from "next/server";
import { AppError } from "@/lib/AppError";
import { createCategory } from "@/features/categories/services/Create";
import { getCategories } from "@/features/categories/services/Read";
import { uploadImage } from "@/lib/cloudinary";
import type { CategorySuccessResponse, CategoriesSuccessResponse, CategoryErrorResponse } from "@/features/categories/types";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const title = formData.get("title") as string | null;
    const iconFile = formData.get("iconFile") as File | null;
    const iconUrl = formData.get("iconUrl") as string | null;

    if (!title) {
      throw new AppError("Title is required", 400);
    }

    let finalIconUrl: string;

    if (iconFile) {
      finalIconUrl = await uploadImage(iconFile, "nexora/categories");
    } else if (iconUrl) {
      finalIconUrl = iconUrl;
    } else {
      throw new AppError("An image URL or file is required", 400);
    }

    const category = await createCategory(title, finalIconUrl);

    return NextResponse.json<CategorySuccessResponse>({
      success: true,
      data: { 
        message: "Category created successfully", 
        category 
      },
    }, { status: 201 });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json<CategoryErrorResponse>(
        { success: false, message: error.message },
        { status: error.statusCode }
      );
    }

    return NextResponse.json<CategoryErrorResponse>(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const categories = await getCategories();

    return NextResponse.json<CategoriesSuccessResponse>({
      success: true,
      data: {
        message: "Categories fetched successfully",
        categories
      },
    }, { status: 200 });
  } catch {
    return NextResponse.json<CategoryErrorResponse>(
      { success: false, message: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}
