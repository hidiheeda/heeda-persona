"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import bluebirdImage from "@/assets/heeda/persona/bluebird/bluebird.svg";
import bluebirdDarkImage from "@/assets/heeda/persona/bluebird/bluebird-dark.svg";
import { AdminGuard } from "@/components/admin-panel";
import { PERSONAS } from "@/lib/personas";
import { cn } from "@/lib/utils";

// 희디희다 워크스페이스의 운명 연구소에서 파랑새 희디를 누르면 오는 페르소나 관리 페이지입니다.
// 목록은 페르소나 페이지와 같은 lib/personas.ts를 씁니다.
export function PersonaManager() {
  return <AdminGuard>{() => <PersonaManagerContent />}</AdminGuard>;
}

function PersonaManagerContent() {
  const openCount = PERSONAS.filter(({ href }) => href).length;

  return (
    <main className="flex flex-col gap-4">
      <Link
        href="/admin"
        className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        워크스페이스로
      </Link>

      <header className="flex flex-wrap items-center gap-4">
        <Image src={bluebirdImage} alt="" className="size-16 dark:hidden" />
        <Image src={bluebirdDarkImage} alt="" className="hidden size-16 dark:block" />
        <div className="mr-auto">
          <p className="text-xs text-muted-foreground">운명 연구소 · 파랑새 희디</p>
          <h1 className="text-2xl font-bold tracking-tight">페르소나 관리</h1>
        </div>
        <Link
          href="/persona"
          className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
        >
          페르소나 페이지 보기
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </header>

      <section aria-labelledby="persona-list-title" className="rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="persona-list-title" className="text-base font-semibold">
            서비스 목록
          </h2>
          <p className="text-sm text-muted-foreground tabular-nums">
            전체 {PERSONAS.length}개 · 공개 중 {openCount}개 · 준비 중 {PERSONAS.length - openCount}개
          </p>
        </div>
        <ul className="mt-4 divide-y divide-border border-t border-border">
          {PERSONAS.map(({ title, description, href, image, imageDark }) => (
            <li key={title} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
              <Image src={image} alt="" className="aspect-3/2 w-20 rounded-md dark:hidden" />
              <Image src={imageDark} alt="" className="hidden aspect-3/2 w-20 rounded-md dark:block" />
              <div className="min-w-0 flex-1 basis-48">
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="text-sm break-keep text-muted-foreground">{description}</p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs",
                  href ? "bg-foreground font-semibold text-background" : "bg-muted text-muted-foreground",
                )}
              >
                {href ? "공개 중" : "준비 중"}
              </span>
              {href && (
                <Link href={href} aria-label={`${title} 열기`} className="text-sm underline underline-offset-2">
                  열기
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
