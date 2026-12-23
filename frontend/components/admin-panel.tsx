import type { ReactNode } from "react";

// 단독 실행에는 로그인이 없어서 관리자 확인 없이 바로 보여 주는 대체 컴포넌트입니다.
// heeda로 합칠 때 절대 가져가지 않습니다. heeda의 admin-panel.tsx가 실제 관리자 확인을 합니다.
export function AdminGuard({ children }: { children: (onRefresh: () => void) => ReactNode }) {
  return <>{children(() => undefined)}</>;
}
