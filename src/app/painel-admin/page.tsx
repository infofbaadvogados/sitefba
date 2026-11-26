import { redirect } from "next/navigation";

export default function AdminIndexPage() {
  redirect("/painel-admin/insights");
}
