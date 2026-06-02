import Link from "next/link";
import { BookOpen, Code2, LayoutDashboard } from "lucide-react";
import Logo from "@/app/components/Logo";

const navItems = [
  { href: "/dashboard",  label: "Início",     icon: LayoutDashboard },
  { href: "/dashboard",  label: "Vídeos",     icon: BookOpen },
  { href: "/exercicios", label: "Exercícios", icon: Code2 },
];

export default function Navbar({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-surface-border bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo size="sm" />

        <nav className="flex items-center gap-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors
                ${active === label
                  ? "bg-brand-50 text-brand"
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"}`}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand font-display">
            U
          </div>
        </div>
      </div>
    </header>
  );
}
