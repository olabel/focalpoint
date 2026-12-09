import { Moon, Sun } from 'lucide-react';

interface ThemeSwitchProps {
  isDark: boolean;
  onToggle: () => void;
  variant?: 'hero' | 'surface';
}

export function ThemeSwitch({ isDark, onToggle, variant = 'surface' }: ThemeSwitchProps) {
  const isHero = variant === 'hero';

  return (
    <div
      role="group"
      aria-label="Color theme appearance"
      className={`inline-flex items-center p-0.5 rounded-sm border transition-colors ${
        isHero
          ? 'bg-slate-950/75 backdrop-blur-md border-white/20 text-white'
          : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
      }`}
    >
      <button
        type="button"
        onClick={() => isDark && onToggle()}
        aria-pressed={!isDark}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B8FD6] ${
          !isDark
            ? 'bg-white text-slate-950 shadow-xs'
            : isHero
              ? 'text-slate-300 hover:text-white'
              : 'text-slate-400 hover:text-slate-100'
        }`}
      >
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Light</span>
      </button>
      <button
        type="button"
        onClick={() => !isDark && onToggle()}
        aria-pressed={isDark}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B8FD6] ${
          isDark
            ? isHero
              ? 'bg-[#14367D] text-white'
              : 'bg-slate-800 text-white'
            : isHero
              ? 'text-slate-200 hover:text-white'
              : 'text-slate-600 hover:text-slate-950'
        }`}
      >
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  );
}
