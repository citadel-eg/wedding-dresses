import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] flex flex-col">
      <AdminTopbar />
      <div className="flex-1 w-full">{children}</div>
    </div>
  );
}
