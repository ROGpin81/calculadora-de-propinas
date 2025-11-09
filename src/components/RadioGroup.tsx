import type { TipPercent } from '../types'

interface RadioGroupProps {
  label: string
  options: TipPercent[]
  value: TipPercent | ''
  error?: string
  onChange: (v: TipPercent) => void
}

export default function RadioGroup({ label, options, value, error, onChange }: RadioGroupProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <label key={opt} className={`cursor-pointer select-none rounded-xl border px-4 py-2 text-sm
            ${value === opt ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'}`}>
            <input
              type="radio"
              name="tip"
              className="mr-2"
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            {opt}%
          </label>
        ))}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}
