import Image from "next/image";
import Link from "next/link";
import logo from "@/app/icon1.png";
import { ThemeToggle } from "@/components/theme-toggle";

// 단독 실행용 네비바입니다. heeda의 nav-bar.tsx에서 로그인·런처·검색을 뺐고, heeda로 합칠 때는 가져가지 않습니다.
export function NavBar() {
  return (
    <header className="sticky top-0 z-30 bg-background">
      <nav aria-label="주요 메뉴" className="page-container flex items-center justify-between py-3 text-foreground/80">
        <Link href="/persona" className="flex items-center gap-1.5 rounded-md py-0.5 hover:bg-muted">
          <Image src={logo} alt="" width={28} height={28} className="size-7 dark:invert" />
          <span className="text-sm font-medium">페르소나</span>
        </Link>
        <div className="flex items-center gap-2.5">
          <Link href="/admin/persona" className="rounded-md px-1.5 py-0.5 text-sm hover:bg-muted">
            관리
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
