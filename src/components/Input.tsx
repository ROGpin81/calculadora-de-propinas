import type { InputHTMLAttributes } from 'react'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string
  error?: string
  onChange: (value: string) => void
}

export default function Input({ label, error, onChange, ...rest }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">{label}</label>
      <input
        {...rest}
        className={`rounded-xl border p-3 outline-none transition ${
          error ? 'border-red-400 focus:ring-2 focus:ring-red-300' : 'border-gray-300 focus:ring-2 focus:ring-blue-300'
        }`}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}
