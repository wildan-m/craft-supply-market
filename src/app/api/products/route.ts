import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const wantCategories = searchParams.get("categories") === "true";
  const categorySlug = searchParams.get("category");

  if (wantCategories) {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    return NextResponse.json({ categories });
  }

  const products = await prisma.product.findMany({
    where: categorySlug
      ? { category: { slug: categorySlug } }
      : undefined,
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, stock, categoryId, imageUrl, featured } =
      body;

    if (!name || !description || price == null || stock == null || !categoryId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const existing = await prisma.product.findUnique({ where: { slug } });
    const finalSlug = existing
      ? `${slug}-${Date.now().toString(36)}`
      : slug;

    const product = await prisma.product.create({
      data: {
        name,
        slug: finalSlug,
        description,
        price: parseFloat(price),
        stock: parseInt(stock, 10),
        categoryId,
        imageUrl: imageUrl || null,
        featured: featured || false,
      },
      include: { category: true },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Failed to create product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
