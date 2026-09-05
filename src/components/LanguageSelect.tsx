import { languages } from "@/lib/languages";

type Props = {
  value: string;
  onChange: (code: string) => void;
  className?: string;
  label?: string;
};

export function LanguageSelect({ value, onChange, className = "", label }: Props) {
  return (
    <label className={`block ${className}`}>
      {label ? (
        <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
          {label}
        </span>
      ) : null}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Answer language"
        className="w-full rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground outline-none transition-colors hover:border-primary focus:border-primary"
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.native} · {language.label}
          </option>
        ))}
      </select>
    </label>
  );
}
