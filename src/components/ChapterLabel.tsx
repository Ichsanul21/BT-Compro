type ChapterLabelProps = {
  number: string
  label: string
  tone?: 'light' | 'dark'
}

export function ChapterLabel({ number, label, tone = 'light' }: ChapterLabelProps) {
  return (
    <p
      className={`chapter-label inline-flex items-center gap-3 ${
        tone === 'dark' ? 'text-steel-300' : 'text-steel-600'
      }`}
    >
      <span className={tone === 'dark' ? 'text-red-on-dark' : 'text-brand-strong'}>{number}</span>
      <span aria-hidden="true" className={`h-px w-8 ${tone === 'dark' ? 'bg-line-dark' : 'bg-line'}`} />
      <span>{label}</span>
    </p>
  )
}
