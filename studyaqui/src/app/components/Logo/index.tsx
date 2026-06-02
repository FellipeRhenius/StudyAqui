import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { icon: "w-7 h-7 text-base rounded-lg",  text: "text-lg" },
  md: { icon: "w-9 h-9 text-xl  rounded-xl",   text: "text-xl" },
  lg: { icon: "w-14 h-14 text-3xl rounded-2xl", text: "text-3xl" },
};

export default function Logo({ size = "md", className }: LogoProps) {
  const s = sizes[size];
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className={cn("flex items-center justify-center bg-brand font-display font-black text-white", s.icon)}>
        S
      </div>
      <span className={cn("font-display font-extrabold text-text-primary tracking-tight", s.text)}>
        Study<span className="text-brand">Aqui</span>
      </span>
    </div>
  );
}
