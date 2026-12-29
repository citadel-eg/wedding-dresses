import type { Metadata } from "next";
import { AdminStockClient } from "@/components/admin/AdminStockClient";
import { getAllBranches } from "@/lib/catalog";
import { getAdminDresses } from "@/lib/supabase-admin";

export const metadata: Metadata = {
  title: "إدارة الفساتين | لوحة الإدارة",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [dresses, branches] = await Promise.all([
    getAdminDresses(),
    getAllBranches(),
  ]);

  return <AdminStockClient initialDresses={dresses} branches={branches} />;
}
