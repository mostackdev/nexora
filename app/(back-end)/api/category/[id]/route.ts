import { NextResponse } from "next/server";
import { AppError } from "@/lib/AppError";
import { updateCategory } from "@/features/categories/services/Update";
import { deleteCategory } from "@/features/categories/services/Delete";
import { uploadImage } from "@/lib/cloudinary";
import type { CategorySuccessResponse, CategoryErrorResponse } from "@/features/categories/types";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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

    const category = await updateCategory(id, title, finalIconUrl);

    return NextResponse.json<CategorySuccessResponse>({
      success: true,
      data: {
        message: "Category updated successfully",
        category,
      },
    }, { status: 200 });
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

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const category = await deleteCategory(id);

    return NextResponse.json<CategorySuccessResponse>({
      success: true,
      data: {
        message: "Category deleted successfully",
        category,
      },
    }, { status: 200 });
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
