"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/app/components/Logo";
import { splashStyles as s } from "./styles";

export default function SplashPage() {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.replace("/login"), 2400);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <main className={s.page}>
      <div className={s.content}>
        <Logo size="lg" />
        <p className={s.tagline}>
          Aprenda programação com vídeos e exercícios práticos
        </p>
        <div className={s.progressWrap} role="progressbar" aria-label="Carregando">
          <div className={s.progressFill} />
        </div>
      </div>
      <span className={s.foot}>UNINASSAU · 2025</span>
    </main>
  );
}
