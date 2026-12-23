import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PersonaAdminLink } from "@/components/persona-admin-link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PERSONAS } from "@/lib/personas";

export default function PersonaPage() {
  return (
    <main aria-labelledby="persona-title" className="flex flex-1 flex-col gap-6 py-6 text-foreground">
      <header className="flex flex-col gap-1.5">
        <h1 id="persona-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
          페르소나
        </h1>
        <p className="text-sm break-keep text-muted-foreground sm:text-base">
          희다, 희디와 함께하는 자기 탐색. 사주팔자부터 시작해 보세요.
        </p>
        <PersonaAdminLink />
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PERSONAS.map(({ title, description, href, image, imageDark }) => (
          <li key={title}>
            <Card className="relative h-full transition-shadow has-[a:hover]:shadow-md has-[a:hover]:ring-foreground/25 has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring">
              <Image src={image} alt="" className="aspect-3/2 w-full dark:hidden" />
              <Image src={imageDark} alt="" className="hidden aspect-3/2 w-full dark:block" />
              <CardHeader className="flex items-center justify-between gap-2">
                <CardTitle>
                  <h2 className="font-bold">{title}</h2>
                </CardTitle>
                {href ? (
                  <Link
                    href={href}
                    aria-label={`${title} 시작하기`}
                    className="flex shrink-0 items-center gap-0.5 rounded-full bg-foreground px-2.5 py-1 text-xs font-semibold text-background outline-none after:absolute after:inset-0 hover:bg-foreground/85"
                  >
                    시작하기
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                    준비 중
                  </span>
                )}
              </CardHeader>
              <CardContent>
                <p className="text-sm break-keep text-foreground/80">{description}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </main>
  );
}
