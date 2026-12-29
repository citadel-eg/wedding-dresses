import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DressFormClient } from "@/components/admin/DressFormClient";
import { getAllBranches } from "@/lib/catalog";
import { getAdminDressById } from "@/lib/supabase-admin";

export const metadata: Metadata = {
  title: "تعديل الفستان | لوحة الإدارة",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditDressPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const [dress, branches] = await Promise.all([
    getAdminDressById(id),
    getAllBranches(),
  ]);

  if (!dress) {
    notFound();
  }

  return (
    <DressFormClient mode="edit" branches={branches} initialDress={dress} />
  );
}
