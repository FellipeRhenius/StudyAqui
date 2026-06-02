export const splashStyles = {
  page:         "min-h-screen flex flex-col items-center justify-center bg-white gap-10",
  content:      "flex flex-col items-center gap-6 animate-fade-up",
  tagline:      "text-text-secondary text-base font-medium text-center max-w-xs leading-relaxed",
  progressWrap: "w-40 h-1 rounded-full bg-surface-border overflow-hidden",
  progressFill: "h-full rounded-full bg-brand animate-progress",
  foot:         "absolute bottom-8 text-xs text-text-muted tracking-widest font-display",
} as const;
