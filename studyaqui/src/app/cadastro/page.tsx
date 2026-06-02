"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, UserPlus, CheckCircle2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import FormField from "@/app/components/Input";
import Logo from "@/app/components/Logo";
import { cn } from "@/lib/utils";
import { cadastroStyles as s } from "./styles";

interface Errors { nome?: string; email?: string; senha?: string; }

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function validate(nome: string, email: string, senha: string): Errors {
  const e: Errors = {};
  if (!nome.trim()) e.nome = "Nome obrigatório";
  else if (nome.trim().length < 2) e.nome = "Mínimo 2 caracteres";
  if (!email) e.email = "E-mail obrigatório";
  else if (!isValidEmail(email)) e.email = "E-mail inválido";
  if (!senha) e.senha = "Senha obrigatória";
  else if (senha.length < 6) e.senha = "Mínimo 6 caracteres";
  return e;
}

export default function CadastroPage() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const live = useCallback((field: keyof Errors, fn: () => string | undefined) => {
    if (submitted) setErrors(prev => ({ ...prev, [field]: fn() }));
  }, [submitted]);

  const handleNome  = useCallback((v: string) => { setNome(v);  live("nome",  () => validate(v, email, senha).nome);  }, [email, senha, live]);
  const handleEmail = useCallback((v: string) => { setEmail(v); live("email", () => validate(nome, v, senha).email); }, [nome, senha, live]);
  const handleSenha = useCallback((v: string) => { setSenha(v); live("senha", () => validate(nome, email, v).senha); }, [nome, email, live]);

  const handleSubmit = useCallback(async () => {
    setSubmitted(true);
    const errs = validate(nome, email, senha);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1100));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => router.push("/login"), 1800);
  }, [nome, email, senha, router]);

  return (
    <main className={s.page}>
      <Card className={s.card}>
        <CardContent className={s.inner}>
          <div className={s.topRow}>
            <button type="button" className={s.backBtn} onClick={() => router.push("/login")} aria-label="Voltar">
              <ArrowLeft size={14} />
            </button>
            <Logo size="sm" />
          </div>

          <div>
            <div className={s.divider} />
            <h1 className={s.heading} style={{ marginTop: 10 }}>Criar conta grátis</h1>
            <p className={s.sub} style={{ marginTop: 4 }}>Comece a aprender hoje mesmo.</p>
          </div>

          <div className={s.steps} aria-hidden>
            <div className={cn(s.dot, s.dotActive)} />
            <div className={s.dot} /><div className={s.dot} />
          </div>

          <form className={s.form} onSubmit={e => { e.preventDefault(); handleSubmit(); }} noValidate>
            {success && (
              <div className={s.success}>
                <CheckCircle2 size={14} /> Conta criada! Redirecionando…
              </div>
            )}
            <FormField label="Nome completo" type="text" value={nome} onChange={handleNome}
              placeholder="Seu nome" error={errors.nome} autoComplete="name" />
            <FormField label="E-mail" type="email" value={email} onChange={handleEmail}
              placeholder="seu@email.com" error={errors.email} autoComplete="email" />
            <FormField label="Senha" type="password" value={senha} onChange={handleSenha}
              placeholder="Mínimo 6 caracteres" error={errors.senha} autoComplete="new-password" />
            <Button type="submit" size="lg" className="w-full mt-1" disabled={loading || success} onClick={handleSubmit}>
              {loading ? <span className="flex items-center gap-2"><span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin"/>Criando…</span>
                : success ? <span className="flex items-center gap-2"><CheckCircle2 size={15}/>Conta criada!</span>
                : <span className="flex items-center gap-2"><UserPlus size={15}/>Criar conta</span>}
            </Button>
          </form>

          <p className={s.linkRow}>
            Já tem conta?{" "}
            <button className={s.link} type="button" onClick={() => router.push("/login")}>Entrar</button>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
