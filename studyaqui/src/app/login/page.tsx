"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { LogIn, TriangleAlert } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import FormField from "@/app/components/Input";
import Logo from "@/app/components/Logo";
import { loginStyles as s } from "./styles";

interface Errors { email?: string; senha?: string; global?: string; }

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function validate(email: string, senha: string): Errors {
  const e: Errors = {};
  if (!email) e.email = "E-mail obrigatório";
  else if (!isValidEmail(email)) e.email = "E-mail inválido";
  if (!senha) e.senha = "Senha obrigatória";
  else if (senha.length < 6) e.senha = "Mínimo 6 caracteres";
  return e;
}

const leftPills = ["React", "Python", "JavaScript", "Git", "TypeScript", "SQL"];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const revalidate = useCallback((e: string, s: string) => {
    if (submitted) setErrors(validate(e, s));
  }, [submitted]);

  const handleEmail = useCallback((v: string) => { setEmail(v); revalidate(v, senha); }, [senha, revalidate]);
  const handleSenha = useCallback((v: string) => { setSenha(v); revalidate(email, v); }, [email, revalidate]);

  const handleSubmit = useCallback(async () => {
    setSubmitted(true);
    const errs = validate(email, senha);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    if (email !== "demo@studyaqui.com" || senha !== "123456") {
      setErrors({ global: "Credenciais inválidas. Use demo@studyaqui.com / 123456" });
      return;
    }
    router.push("/dashboard");
  }, [email, senha, router]);

  return (
    <div className={s.page}>
      {/* Painel esquerdo decorativo */}
      <aside className={s.leftPanel}>
        <div className={s.leftTop}>
          <Logo size="md" />
          <p className={s.leftQuote}>
            O melhor momento para aprender a programar é agora.
          </p>
          <p className={s.leftSub}>
            Acesse vídeos, resolva exercícios e evolua no seu ritmo.
          </p>
          <div className={s.leftPills}>
            {leftPills.map(p => <span key={p} className={s.pill}>{p}</span>)}
          </div>
        </div>
        <p className="text-xs text-text-muted font-display tracking-widest">UNINASSAU · 2025</p>
      </aside>

      {/* Formulário */}
      <main className={s.rightPanel}>
        <div className={s.formWrap}>
          <div className="lg:hidden mb-2"><Logo size="md" /></div>
          <div>
            <div className={s.divider} />
            <h1 className={s.heading} style={{ marginTop: 12 }}>Entrar na conta</h1>
            <p className={s.sub}>Bem-vindo de volta! Acesse sua conta.</p>
          </div>

          <form className={s.form} onSubmit={e => { e.preventDefault(); handleSubmit(); }} noValidate>
            {errors.global && (
              <div className={s.errBox}>
                <TriangleAlert size={14} />{errors.global}
              </div>
            )}
            <FormField label="E-mail" type="email" value={email} onChange={handleEmail}
              placeholder="demo@studyaqui.com" error={errors.email} autoComplete="email" />
            <FormField label="Senha" type="password" value={senha} onChange={handleSenha}
              placeholder="••••••••" error={errors.senha} autoComplete="current-password" />
            <Button type="submit" size="lg" className="w-full mt-1" disabled={loading} onClick={handleSubmit}>
              {loading
                ? <span className="flex items-center gap-2"><span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />Entrando…</span>
                : <span className="flex items-center gap-2"><LogIn size={15} />Entrar</span>}
            </Button>
          </form>

          <p className={s.linkRow}>
            Não tem conta?{" "}
            <button className={s.link} type="button" onClick={() => router.push("/cadastro")}>
              Criar conta grátis
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
