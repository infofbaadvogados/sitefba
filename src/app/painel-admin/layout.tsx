import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminBotIdInit } from "@/components/admin/AdminBotIdInit";

export const metadata: Metadata = {
  title: {
    default: "Painel Editorial",
    template: "%s | Painel FBA",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-fba-bg text-fba-text">
      <AdminBotIdInit />
      {children}
    </div>
  );
}
