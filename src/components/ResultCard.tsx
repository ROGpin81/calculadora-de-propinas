interface ResultCardProps {
  tipText?: string
  totalText?: string
  show: boolean
}

export default function ResultCard({ tipText, totalText, show }: ResultCardProps) {
  if (!show) return null
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold">Resultados</h3>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-sm text-gray-600">Propina</p>
          <p className="text-xl font-bold">{tipText}</p>
        </div>
        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-sm text-gray-600">Total a pagar</p>
          <p className="text-xl font-bold">{totalText}</p>
        </div>
      </div>
    </div>
  )
}
