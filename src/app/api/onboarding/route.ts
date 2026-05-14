import { NextResponse } from "next/server";
import crypto from "node:crypto";

type BranchPayload = {
  name: string;
  contactNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isPrimary: boolean;
  mirroredFromRestaurant: boolean;
};

type RestaurantPayload = {
  name: string;
  ownerName: string;
  contactNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  gstNumber: string;
  branches: BranchPayload[];
};

type UserPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  businessName: string;
};

export async function POST(request: Request) {
  let body: { user?: UserPayload; restaurant?: RestaurantPayload };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON body." },
      { status: 400 },
    );
  }

  if (!body.user || !body.restaurant) {
    return NextResponse.json(
      { ok: false, message: "Missing user or restaurant payload." },
      { status: 400 },
    );
  }
  if (!body.restaurant.branches || body.restaurant.branches.length === 0) {
    return NextResponse.json(
      { ok: false, message: "At least one branch is required." },
      { status: 400 },
    );
  }

  // Prototype: log the two payloads instead of calling the Java backend.
  // Replace with a fetch() to your Spring Boot service when wiring the real API.
  const userId = crypto.randomUUID();
  const restaurantId = crypto.randomUUID();
  const branchIds = body.restaurant.branches.map(() => crypto.randomUUID());

  // eslint-disable-next-line no-console
  console.log("[onboarding] user payload", { userId, ...body.user, password: "***redacted***" });
  // eslint-disable-next-line no-console
  console.log("[onboarding] restaurant payload", { restaurantId, branchIds, ...body.restaurant });

  return NextResponse.json({
    ok: true,
    userId,
    restaurantId,
    branchIds,
  });
}
