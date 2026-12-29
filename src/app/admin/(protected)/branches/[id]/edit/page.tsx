import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BranchFormClient } from "@/components/admin/BranchFormClient";
import { getAdminBranchById } from "@/lib/supabase-admin";

export const metadata: Metadata = {
  title: "تعديل الفرع | لوحة الإدارة",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditBranchPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const branch = await getAdminBranchById(id);

  if (!branch) {
    notFound();
  }

  return <BranchFormClient mode="edit" initialBranch={branch} />;
}
