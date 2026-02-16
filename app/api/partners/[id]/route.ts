import { NextResponse } from "next/server";
import { Partner } from "@/lib/models/partner";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  req: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params; // 🔥 REQUIRED IN NEXT 15

    console.log("Partner ID:", id);

    const partner = await Partner.findOne({
      where: { id }, // Change if your PK column isn't "id"
    });

    if (!partner) {
      return NextResponse.json(
        { error: "Partner not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(partner);
  } catch (err) {
    console.error("GET Partner error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params; // 🔥 REQUIRED
    const data = await req.json();

    const partner = await Partner.findOne({
      where: { id },
    });

    if (!partner) {
      return NextResponse.json(
        { error: "Partner not found" },
        { status: 404 }
      );
    }

    await partner.update(data);
    return NextResponse.json(partner);
  } catch (err) {
    console.error("PATCH Partner error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params; // 🔥 REQUIRED

    const partner = await Partner.findOne({
      where: { id },
    });

    if (!partner) {
      return NextResponse.json(
        { error: "Partner not found" },
        { status: 404 }
      );
    }

    await partner.destroy();
    return NextResponse.json({ message: "Partner deleted" });
  } catch (err) {
    console.error("DELETE Partner error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
