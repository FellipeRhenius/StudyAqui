"use client";
import { useState, useCallback, useMemo } from "react";
import { Code2, CheckCircle2, Clock, ChevronRight, X, Play, RotateCcw } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { cn } from "@/lib/utils";
import { exerciciosStyles as s } from "./styles";

/* ── tipos ── */
type Difficulty = "Fácil" | "Médio" | "Difícil";
type Tag = "JavaScript" | "Python" | "Lógica" | "React";
type Status = "novo" | "tentando" | "resolvido";

interface Exercise {
  id: number; title: string; description: string;
  difficulty: Difficulty; tag: Tag; status: Status;
  codeSnippet: string; expectedOutput: string; hint: string;
}

/* ── dados ilustrativos ── */
const exercises: Exercise[] = [
  {
    id: 1, title: "Soma de dois números", tag: "JavaScript", difficulty: "Fácil", status: "resolvido",
    description: "Escreva uma função que receba dois números e retorne a soma deles.",
    codeSnippet: `function soma(a, b) {\n  // seu código aqui\n}`,
    expectedOutput: "soma(3, 4) // → 7",
    hint: "Use o operador + para somar os parâmetros.",
  },
  {
    id: 2, title: "Verificar número par ou ímpar", tag: "JavaScript", difficulty: "Fácil", status: "resolvido",
    description: "Crie uma função que retorne 'par' ou 'ímpar' conforme o número recebido.",
    codeSnippet: `function parOuImpar(n) {\n  // seu código aqui\n}`,
    expectedOutput: "parOuImpar(4) // → 'par'",
    hint: "O operador % (módulo) divide e retorna o resto.",
  },
  {
    id: 3, title: "Inverter uma string", tag: "JavaScript", difficulty: "Médio", status: "tentando",
    description: "Escreva uma função que receba uma string e retorne ela invertida.",
    codeSnippet: `function inverter(str) {\n  // seu código aqui\n}`,
    expectedOutput: "inverter('hello') // → 'olleh'",
    hint: "Experimente split(''), reverse() e join('').",
  },
  {
    id: 4, title: "FizzBuzz", tag: "Lógica", difficulty: "Fácil", status: "tentando",
    description: "Para múltiplos de 3 retorne 'Fizz', de 5 retorne 'Buzz', de ambos retorne 'FizzBuzz'.",
    codeSnippet: `function fizzBuzz(n) {\n  // seu código aqui\n}`,
    expectedOutput: "fizzBuzz(15) // → 'FizzBuzz'",
    hint: "Verifique o caso FizzBuzz antes dos outros.",
  },
  {
    id: 5, title: "Fatorial recursivo", tag: "Python", difficulty: "Médio", status: "novo",
    description: "Implemente uma função que calcule o fatorial de n usando recursão.",
    codeSnippet: `def fatorial(n):\n    # seu código aqui`,
    expectedOutput: "fatorial(5) # → 120",
    hint: "Caso base: fatorial(0) = 1.",
  },
  {
    id: 6, title: "Filtrar números pares de uma lista", tag: "Python", difficulty: "Fácil", status: "novo",
    description: "Dada uma lista de inteiros, retorne somente os números pares.",
    codeSnippet: `def filtrar_pares(lista):\n    # seu código aqui`,
    expectedOutput: "filtrar_pares([1,2,3,4]) # → [2, 4]",
    hint: "Use list comprehension com condição n % 2 == 0.",
  },
  {
    id: 7, title: "Palíndromo", tag: "Lógica", difficulty: "Médio", status: "novo",
    description: "Verifique se uma palavra é um palíndromo (igual de trás pra frente).",
    codeSnippet: `function palindromo(str) {\n  // seu código aqui\n}`,
    expectedOutput: "palindromo('arara') // → true",
    hint: "Compare a string original com ela invertida.",
  },
  {
    id: 8, title: "useState para contador", tag: "React", difficulty: "Médio", status: "novo",
    description: "Crie um componente React com um contador que incrementa e decrementa via botões.",
    codeSnippet: `function Contador() {\n  // use useState aqui\n  return (\n    <div>\n      {/* botões aqui */}\n    </div>\n  );\n}`,
    expectedOutput: "Clique em + para aumentar e - para diminuir o valor.",
    hint: "useState retorna [valor, setter]. Use onClick nos botões.",
  },
];

const filters: (Tag | "Todos")[] = ["Todos", "JavaScript", "Python", "Lógica", "React"];

const diffColors: Record<Difficulty, string> = {
  "Fácil":   "bg-success-light text-green-700",
  "Médio":   "bg-warning-light text-amber-700",
  "Difícil": "bg-error-light text-red-700",
};

const statusConfig: Record<Status, { label: string; variant: "success"|"warning"|"gray" }> = {
  resolvido: { label: "Resolvido",  variant: "success" },
  tentando:  { label: "Em progresso", variant: "warning" },
  novo:      { label: "Novo",       variant: "gray" },
};

/* ── Modal de resolução ── */
function ExerciseModal({ ex, onClose }: { ex: Exercise; onClose: () => void }) {
  const [code, setCode] = useState(ex.codeSnippet);
  const [output, setOutput] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [ran, setRan] = useState(false);

  const handleRun = useCallback(() => {
    setRan(true);
    setOutput(`// Saída esperada:\n${ex.expectedOutput}\n\n// ✅ Ótimo trabalho! Confira a lógica acima.`);
  }, [ex]);

  const handleReset = useCallback(() => {
    setCode(ex.codeSnippet);
    setOutput("");
    setRan(false);
    setShowHint(false);
  }, [ex]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm animate-fade-in"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-surface-border shadow-xl flex flex-col gap-0 overflow-hidden animate-fade-up max-h-[90vh] overflow-y-auto scrollbar-thin">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-surface-border">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={cn(s.diffBadge, diffColors[ex.difficulty])}>{ex.difficulty}</span>
              <Badge variant="gray">{ex.tag}</Badge>
            </div>
            <h2 className="font-display font-bold text-text-primary text-lg">{ex.title}</h2>
            <p className="text-sm text-text-secondary leading-relaxed">{ex.description}</p>
          </div>
          <button onClick={onClose} className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:bg-surface-hover hover:text-text-primary transition-colors">
            <X size={15} />
          </button>
        </div>

        {/* Editor simulado */}
        <div className="p-6 flex flex-col gap-4">
          <div className="rounded-xl border border-surface-border overflow-hidden">
            <div className="flex items-center justify-between bg-surface px-4 py-2 border-b border-surface-border">
              <span className="text-xs font-semibold font-mono text-text-muted">editor.{ex.tag === "Python" ? "py" : ex.tag === "React" ? "jsx" : "js"}</span>
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-300"/>
                <span className="w-3 h-3 rounded-full bg-yellow-300"/>
                <span className="w-3 h-3 rounded-full bg-green-300"/>
              </div>
            </div>
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              className="w-full font-mono text-xs text-text-primary bg-white p-4 resize-none outline-none leading-relaxed min-h-[140px]"
              spellCheck={false}
              aria-label="Editor de código"
            />
          </div>

          {/* Output */}
          {output && (
            <div className="rounded-xl bg-surface border border-surface-border p-4 font-mono text-xs text-text-secondary leading-relaxed whitespace-pre-wrap">
              {output}
            </div>
          )}

          {/* Dica */}
          {showHint && (
            <div className="rounded-xl bg-brand-50 border border-brand-100 px-4 py-3 text-sm text-brand flex items-start gap-2">
              <span className="mt-0.5">💡</span>
              <span>{ex.hint}</span>
            </div>
          )}

          {/* Ações */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button onClick={handleRun} className="flex items-center gap-1.5">
              <Play size={14} /> Executar
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset} className="flex items-center gap-1.5">
              <RotateCcw size={13} /> Resetar
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setShowHint(p => !p)}>
              {showHint ? "Ocultar dica" : "Ver dica 💡"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Página ── */
export default function ExerciciosPage() {
  const [activeFilter, setActiveFilter] = useState<Tag | "Todos">("Todos");
  const [activeEx, setActiveEx] = useState<Exercise | null>(null);

  const filtered = useMemo(
    () => activeFilter === "Todos" ? exercises : exercises.filter(e => e.tag === activeFilter),
    [activeFilter]
  );

  return (
    <div className={s.page}>
      <Navbar active="Exercícios" />

      <main className={s.main}>
        <div className={s.header}>
          <h1 className={s.title}>Exercícios de Programação</h1>
          <p className={s.sub}>Pratique o que aprendeu — do básico ao intermediário.</p>
        </div>

        {/* Filtros */}
        <div className={s.filterRow}>
          {filters.map(f => (
            <button key={f}
              className={cn(s.filterBtn, activeFilter === f && s.filterActive)}
              onClick={() => setActiveFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        {/* Grade */}
        <div className={s.grid}>
          {filtered.map(ex => {
            const st = statusConfig[ex.status];
            return (
              <div key={ex.id} className={s.card}>
                <div className={s.cardTop}>
                  <div className={s.cardMeta}>
                    <span className={cn(s.diffBadge, diffColors[ex.difficulty])}>{ex.difficulty}</span>
                    <Badge variant={st.variant}>
                      {ex.status === "resolvido" && <CheckCircle2 size={10} />}
                      {st.label}
                    </Badge>
                    <Badge variant="gray">{ex.tag}</Badge>
                  </div>
                  <h3 className={s.cardTitle}>{ex.title}</h3>
                  <p className={s.cardDesc}>{ex.description}</p>
                  {/* Preview de código */}
                  <pre className={s.codePreview}><code>{ex.codeSnippet}</code></pre>
                </div>
                <div className={s.cardFooter}>
                  <span className="flex items-center gap-1 text-xs text-text-muted">
                    <Clock size={11} /> ~10 min
                  </span>
                  <button className={s.solveBtn} onClick={() => setActiveEx(ex)}>
                    {ex.status === "resolvido" ? "Revisar" : "Resolver"}
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {activeEx && <ExerciseModal ex={activeEx} onClose={() => setActiveEx(null)} />}
    </div>
  );
}
