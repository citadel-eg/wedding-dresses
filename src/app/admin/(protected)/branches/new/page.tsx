import type { Metadata } from "next";
import { BranchFormClient } from "@/components/admin/BranchFormClient";

export const metadata: Metadata = {
  title: "إضافة فرع جديد | لوحة الإدارة",
  robots: { index: false, follow: false },
};

export default function AddBranchPage() {
  return <BranchFormClient mode="create" />;
}
