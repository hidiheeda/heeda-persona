"use client";

import Link from "next/link";
import { useAuthStore } from "@/lib/stores";

// 페르소나 페이지에서 관리자에게만 보이는 관리 페이지 링크입니다.
export function PersonaAdminLink() {
  const isAdmin = useAuthStore((state) => state.isAdmin);
  if (!isAdmin) return null;
  return (
    <Link href="/admin/persona" className="w-fit text-sm underline underline-offset-2">
      페르소나 관리로 가기
    </Link>
  );
}
