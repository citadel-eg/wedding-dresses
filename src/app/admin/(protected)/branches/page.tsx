import type { Metadata } from "next";
import { AdminBranchesClient } from "@/components/admin/AdminBranchesClient";
import { getAdminBranches } from "@/lib/supabase-admin";

export const metadata: Metadata = {
  title: "إدارة الفروع | لوحة الإدارة",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminBranchesPage() {
  const branches = await getAdminBranches();
  return <AdminBranchesClient initialBranches={branches} />;
}
