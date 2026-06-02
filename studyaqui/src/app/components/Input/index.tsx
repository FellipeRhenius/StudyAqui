"use client";
import { memo, useState, useCallback, useId } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  autoComplete?: string;
}

const FormField = memo(function FormField({ label, type = "text", value, onChange, placeholder, error, autoComplete }: FormFieldProps) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPass = type === "password";

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value), [onChange]);
  const toggle = useCallback(() => setShow(p => !p), []);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={isPass ? (show ? "text" : "password") : type}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={cn(isPass && "pr-11", error && "border-error focus:border-error focus:shadow-none")}
        />
        {isPass && (
          <button type="button" onClick={toggle} aria-label={show ? "Ocultar" : "Mostrar"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors">
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {error && (
        <span id={`${id}-err`} role="alert" className="flex items-center gap-1 text-xs text-error font-medium">
          <AlertCircle size={11} /> {error}
        </span>
      )}
    </div>
  );
});

export default FormField;
