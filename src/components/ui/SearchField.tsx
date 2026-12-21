import { Search, X } from 'lucide-react'

export default function SearchField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="flex min-h-11 items-center gap-2.5 rounded-xl border border-line bg-inset pl-3 transition-colors focus-within:border-accent/50">
      <Search className="size-4 shrink-0 text-faint" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full min-w-0 bg-transparent text-[0.9375rem] outline-none placeholder:text-faint"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="press flex size-11 shrink-0 items-center justify-center text-faint hover:text-ink"
        >
          <X className="size-4" />
        </button>
      )}
    </label>
  )
}
