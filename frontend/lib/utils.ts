import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 집무실·작은 숲·작업장·매화숲 제목 옆의 이동·토글 버튼 모양입니다.
export const PLAQUE_CLASS =
  "cursor-pointer rounded-md border border-border bg-background px-3 py-1 text-sm font-medium text-foreground transition-colors hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
