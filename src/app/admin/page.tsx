import { redirect } from "next/navigation";
import { checkAdminAuth, getAdminData } from "@/app/actions/admin";
import AdminDashboardClient from "./AdminDashboardClient";

export default async function AdminPage() {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    redirect("/admin/login");
  }

  const initialData = await getAdminData();

  return <AdminDashboardClient initialData={initialData} />;
}
