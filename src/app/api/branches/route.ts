import { NextResponse } from "next/server";
import { catalogBranchToBranchData, getAllBranches } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  const branches = await getAllBranches();
  return NextResponse.json({
    branches: branches.map(catalogBranchToBranchData),
  });
}
