import { NextResponse } from "next/server";

import { AppError } from "@/lib/AppError";
import { uploadImage } from "@/lib/cloudinary";

import { createProduct } from "@/features/products/services/Create";
import { getProducts } from "@/features/products/services/Read";
import { productSchema } from "@/features/products/validations/productSchema";

import type {
  ProductErrorResponse,
  ProductsSuccessResponse,
  ProductSuccessResponse,
  Variant,
} from "@/features/products/types";

export async function POST(request: Request) {
  try {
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

    const product = await createProduct({
      ...payload.data,
      variants,
    });

    return NextResponse.json<ProductSuccessResponse>(
      {
        success: true,
        data: {
          message: "Product created successfully",
          product,
        },
      },
      { status: 201 }
    );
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

export async function GET() {
  try {
    const products = await getProducts();

    return NextResponse.json<ProductsSuccessResponse>({
      success: true,
      data: {
        message: "Products fetched successfully",
        products,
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
        message: "Failed to fetch products",
      },
      {
        status: 500,
      }
    );
  }
}
