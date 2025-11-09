import type { ReactNode } from 'react'

interface AlertProps {
  title?: string
  children: ReactNode
  onClose?: () => void
}

export default function Alert({ title = 'Validación', children, onClose }: AlertProps) {
  return (
    <div className="mb-4 rounded-md border border-yellow-300 bg-yellow-50 p-3 text-yellow-900">
      <div className="flex items-center gap-2">
        <h4 className="font-semibold">{title}</h4>
        <div className="mt-1 text-sm">{children}</div>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="mt-2 rounded-md px-2 py-1 text-sm font-medium text-red-800 hover:bg-red-100"
        >
          Cerrar
        </button>
      )}
    </div>
  )
}
