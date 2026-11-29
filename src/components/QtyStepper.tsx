import { toFaDigits } from '../lib/format'

type QtyStepperProps = {
  value: number
  onChange: (value: number) => void
  /** Read by screen readers for the whole group, e.g. "تعداد Best of Chevignon" */
  label?: string
  min?: number
  max?: number
  size?: 'md' | 'lg'
}

export function QtyStepper({ value, onChange, label = 'تعداد', min = 1, max = 9, size = 'md' }: QtyStepperProps) {
  const button = `${size === 'lg' ? 'h-[54px] w-12' : 'size-11'} inline-flex items-center justify-center text-lg transition-colors duration-300 hover:text-cognac disabled:cursor-not-allowed disabled:text-line-strong`

  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-line-strong">
      <button
        type="button"
        aria-label="افزایش تعداد"
        className={button}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
      <span aria-live="polite" className="min-w-7 text-center text-base">
        {toFaDigits(value)}
      </span>
      <button
        type="button"
        aria-label="کاهش تعداد"
        className={button}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
    </div>
  )
}
