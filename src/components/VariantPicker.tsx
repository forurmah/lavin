import type { Variant } from '../types/product'

type VariantPickerProps = {
  variants: Variant[]
  selectedId: number
  onSelect: (id: number) => void
}

/** Size/type buttons for perfume, round shade swatches for makeup (when variants have a colour). */
export function VariantPicker({ variants, selectedId, onSelect }: VariantPickerProps) {
  const shades = variants.some((v) => v.shadeHex !== null)
  const selected = variants.find((v) => v.id === selectedId)

  return (
    <fieldset className="flex flex-col gap-3.5">
      <legend className="mb-3.5 flex gap-2.5 text-sm font-medium">
        <span>{shades ? 'رنگ' : 'حجم و نوع'}</span>
        {shades && selected && <span className="font-normal text-text-3">{selected.label}</span>}
      </legend>

      <div className={`flex flex-wrap ${shades ? 'gap-3' : 'gap-2.5'}`}>
        {variants.map((v) => {
          const on = v.id === selectedId
          const label = v.inStock ? v.label : `${v.label} (ناموجود)`
          if (shades) {
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={on}
                aria-label={label}
                disabled={!v.inStock}
                onClick={() => onSelect(v.id)}
                style={{ backgroundColor: v.shadeHex ?? undefined }}
                className={`size-11 rounded-full border border-espresso/15 transition-shadow duration-300 disabled:opacity-40 ${
                  on ? 'shadow-[0_0_0_3px_var(--color-champagne),0_0_0_4px_var(--color-espresso)]' : ''
                }`}
              />
            )
          }
          return (
            <button
              key={v.id}
              type="button"
              aria-pressed={on}
              disabled={!v.inStock}
              onClick={() => onSelect(v.id)}
              className={`inline-flex min-h-12 min-w-24 items-center justify-center border px-[18px] text-[15px] transition-colors duration-300 disabled:cursor-not-allowed disabled:line-through disabled:opacity-50 ${
                on ? 'border-espresso bg-espresso text-champagne' : 'border-line-strong hover:border-espresso'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
