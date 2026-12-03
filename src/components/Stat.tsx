export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[clamp(34px,3.4vw,50px)] leading-none font-semibold tracking-[-0.04em] text-ink">{value}</span>
      <span className="max-w-[22ch] text-[14.5px] text-muted">{label}</span>
    </div>
  )
}
