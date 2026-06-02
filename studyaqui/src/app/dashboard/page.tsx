import { Play, Clock, BookOpen, Code2, Trophy, Flame } from "lucide-react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { Badge } from "@/app/components/ui/badge";
import { dashboardStyles as s } from "./styles";

/* ── dados ilustrativos ── */
const stats = [
  { label: "Vídeos assistidos", value: "12",  icon: BookOpen, color: "bg-brand-100 text-brand" },
  { label: "Exercícios feitos",  value: "8",   icon: Code2,    color: "bg-success-light text-green-700" },
  { label: "Dias seguidos",      value: "5",   icon: Flame,    color: "bg-warning-light text-amber-700" },
  { label: "Pontos ganhos",      value: "340", icon: Trophy,   color: "bg-error-light text-red-700" },
];

const videos = [
  {
    id: 1, title: "Introdução ao JavaScript — Variáveis e Tipos",
    duration: "18:32", level: "Iniciante", progress: 100,
    tag: "JavaScript", gradient: "from-yellow-100 to-yellow-50", tagVariant: "warning" as const,
  },
  {
    id: 2, title: "Funções e Escopo em JavaScript",
    duration: "24:10", level: "Iniciante", progress: 60,
    tag: "JavaScript", gradient: "from-yellow-100 to-yellow-50", tagVariant: "warning" as const,
  },
  {
    id: 3, title: "Componentes React do Zero",
    duration: "31:05", level: "Intermediário", progress: 30,
    tag: "React", gradient: "from-blue-100 to-blue-50", tagVariant: "default" as const,
  },
  {
    id: 4, title: "Hooks: useState e useEffect na Prática",
    duration: "28:44", level: "Intermediário", progress: 0,
    tag: "React", gradient: "from-blue-100 to-blue-50", tagVariant: "default" as const,
  },
  {
    id: 5, title: "Fundamentos de Python — Listas e Dicionários",
    duration: "22:18", level: "Iniciante", progress: 0,
    tag: "Python", gradient: "from-green-100 to-green-50", tagVariant: "success" as const,
  },
  {
    id: 6, title: "Git e GitHub para Desenvolvedores",
    duration: "35:50", level: "Iniciante", progress: 0,
    tag: "Git", gradient: "from-gray-100 to-gray-50", tagVariant: "gray" as const,
  },
];

export default function DashboardPage() {
  return (
    <div className={s.page}>
      <Navbar active="Vídeos" />

      <main className={s.main}>
        {/* Boas-vindas */}
        <div className={s.welcome}>
          <h1 className={s.welcomeTitle}>Olá, bem-vindo de volta! 👋</h1>
          <p className={s.welcomeSub}>Continue de onde parou — seu progresso está te esperando.</p>
        </div>

        {/* Stats */}
        <div className={s.statsRow}>
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className={s.statCard}>
              <div className={`${s.statIcon} ${color}`}><Icon size={16} /></div>
              <span className={s.statNum}>{value}</span>
              <span className={s.statLabel}>{label}</span>
            </div>
          ))}
        </div>

        {/* Vídeos */}
        <section className="flex flex-col gap-5">
          <div className={s.sectionHeader}>
            <h2 className={s.sectionTitle}>Vídeos disponíveis</h2>
            <span className={s.seeAll}>Ver todos</span>
          </div>

          <div className={s.videoGrid}>
            {videos.map((v) => (
              <div key={v.id} className={s.videoCard}>
                {/* Thumbnail ilustrativo */}
                <div className={`${s.videoThumb} bg-gradient-to-br ${v.gradient}`}>
                  <div className={s.videoPlayBtn}>
                    <Play size={20} className="text-brand fill-brand ml-0.5" />
                  </div>
                  {v.progress === 100 && (
                    <span className="absolute top-2 right-2 rounded-full bg-success px-2 py-0.5 text-[10px] font-bold text-white">
                      Concluído
                    </span>
                  )}
                  {v.progress > 0 && v.progress < 100 && (
                    <span className="absolute top-2 right-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
                      Em andamento
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className={s.videoBody}>
                  <div className="flex items-center gap-2">
                    <Badge variant={v.tagVariant}>{v.tag}</Badge>
                    <Badge variant="gray">{v.level}</Badge>
                  </div>
                  <p className={s.videoTitle}>{v.title}</p>
                  <div className={s.videoMeta}>
                    <span className="flex items-center gap-1"><Clock size={11} />{v.duration}</span>
                  </div>
                  {v.progress > 0 && (
                    <div className={s.progressWrap}>
                      <div className={s.progressFill} style={{ width: `${v.progress}%` }} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Exercícios */}
        <div className="rounded-2xl bg-brand-50 border border-brand-100 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-text-primary">Pronto para praticar?</h3>
            <p className="text-sm text-text-secondary mt-1">Resolva exercícios e consolide o que aprendeu nos vídeos.</p>
          </div>
          <Link href="/exercicios"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-btn hover:bg-brand-dark transition-colors">
            <Code2 size={15} /> Ir para Exercícios
          </Link>
        </div>
      </main>
    </div>
  );
}
