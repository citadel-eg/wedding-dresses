import type { Metadata } from "next";
import { DressFormClient } from "@/components/admin/DressFormClient";
import { getAllBranches } from "@/lib/catalog";
import { getAdminDresses } from "@/lib/supabase-admin";

export const metadata: Metadata = {
  title: "إضافة فستان | لوحة الإدارة",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AddDressPage() {
  const [branches, dresses] = await Promise.all([
    getAllBranches(),
    getAdminDresses(),
  ]);

  const nextNum = 1042 + dresses.length;
  const suggestedCode = `WD-${nextNum}`;

  return (
    <DressFormClient
      mode="create"
      branches={branches}
      suggestedCode={suggestedCode}
    />
  );
}
