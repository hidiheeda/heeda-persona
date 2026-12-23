import { redirect } from "next/navigation";

// 단독 실행에서는 페르소나 페이지가 첫 화면입니다.
export default function HomePage() {
  redirect("/persona");
}
