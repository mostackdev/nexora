import { NextResponse } from "next/server";

import { AppError } from "@/lib/AppError";
import { uploadImage } from "@/lib/cloudinary";

import { deleteProduct } from "@/features/products/services/Delete";
import { updateProduct } from "@/features/products/services/Update";
import { productSchema } from "@/features/products/validations/productSchema";

import type {
  ProductErrorResponse,
  ProductSuccessResponse,
  Variant,
} from "@/features/products/types";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;
    const formData = await request.formData();

    const rawProduct = {
      title: formData.get("title"),
      categoryId: formData.get("categoryId"),
      price: Number(formData.get("price")),
      gender: formData.get("gender"),
    };

    const payload = productSchema.safeParse(rawProduct);
    if (!payload.success) {
      throw new AppError(
        payload.error.issues[0]?.message ?? "Invalid product data",
        400
      );
    }

    const rawVariants = JSON.parse(
      (formData.get("variants") as string) || "[]"
    ) as Variant[];

    const variants = await Promise.all(
      rawVariants.map(async (variant, index) => {
        const file = formData.get(`variantImage_${index}`) as File | null;

        if (file && file.size > 0) {
          const uploadedUrl = await uploadImage(file, "nexora/products");
          return { ...variant, image: uploadedUrl };
        }

        return variant;
      })
    );

    const product = await updateProduct(id, {
      ...payload.data,
      variants,
    });

    return NextResponse.json<ProductSuccessResponse>({
      success: true,
      data: {
        message: "Product updated successfully",
        product,
      },
    });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json<ProductErrorResponse>(
        {
          success: false,
          message: error.message,
        },
        {
          status: error.statusCode,
        }
      );
    }

    return NextResponse.json<ProductErrorResponse>(
      {
        success: false,
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const product = await deleteProduct(id);

    return NextResponse.json<ProductSuccessResponse>({
      success: true,
      data: {
        message: "Product deleted successfully",
        product,
      },
    });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json<ProductErrorResponse>(
        {
          success: false,
          message: error.message,
        },
        {
          status: error.statusCode,
        }
      );
    }

    return NextResponse.json<ProductErrorResponse>(
      {
        success: false,
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}
