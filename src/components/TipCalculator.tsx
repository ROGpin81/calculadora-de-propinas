import Input from './Input'
import RadioGroup from './RadioGroup'
import ResultCard from './ResultCard'
import Alert from './Alert'
import { useTip } from '../hooks/useTip'

export default function TipCalculator() {
  const {
    form, errors, showAlert,
    setAmount, setPercent,
    submit, reset, formatted, result
  } = useTip()

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault()
    submit()
  }

  return (
    <div className="mx-auto max-w-xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Calculadora de Propinas</h1>

      {showAlert && (
        <Alert onClose={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ul className="list-inside list-disc">
            {errors.amount && <li>{errors.amount}</li>}
            {errors.percent && <li>{errors.percent}</li>}
          </ul>
        </Alert>
      )}

      <form
        className="mb-6 grid grid-cols-1 gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
        onSubmit={handleCalculate}
      >
        <Input
          label="Monto de la cuenta (HNL)"
          type="text"
          inputMode="decimal"
          placeholder="Ej. 1250.75"
          value={form.amount}
          onChange={setAmount}
          error={errors.amount}
        />

        <RadioGroup
          label="Selecciona el porcentaje"
          options={[10, 15, 20]}
          value={form.percent}
          onChange={setPercent}
          error={errors.percent}
        />

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Calcular
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl border border-gray-300 px-4 py-2 font-medium hover:bg-gray-50"
          >
            Limpiar
          </button>
        </div>
      </form>

      <ResultCard
        tipText={formatted?.tip}
        totalText={formatted?.total}
        show={Boolean(result)}
      />

      <p className="mt-6 text-sm text-gray-600">
        Consejito: puedes cambiar rápidamente el porcentaje y volver a presionar <b>Calcular</b>.
      </p>
    </div>
  )
}
