import { useMemo, useState } from 'react'
import type { FormState, TipPercent, CalcResult, ValidationErrors } from '../types'

const CURRENCY = 'HNL'                  // Lempira
const LOCALE = 'es-HN'                  // Formato Honduras

const currency = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: CURRENCY
})

function parseAmount(value: string): number {
  const n = Number(value.replace(',', '.'))
  return Number.isFinite(n) ? n : NaN
}

export function useTip() {
  const [form, setForm] = useState<FormState>({ amount: '', percent: '' })
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [showAlert, setShowAlert] = useState(false)

  function setAmount(value: string) {
    setForm(prev => ({ ...prev, amount: value }))
  }

  function setPercent(value: TipPercent) {
    setForm(prev => ({ ...prev, percent: value }))
  }

  function validate(): boolean {
    const e: ValidationErrors = {}
    const amountNum = parseAmount(form.amount)

    if (!form.amount.trim()) {
      e.amount = 'Ingrese el monto de la cuenta.'
    } else if (Number.isNaN(amountNum)) {
      e.amount = 'El monto debe ser numérico.'
    } else if (amountNum <= 0) {
      e.amount = 'El monto debe ser mayor a 0.'
    }

    if (form.percent === '') {
      e.percent = 'Seleccione un porcentaje de propina.'
    }

    setErrors(e)
    setShowAlert(Object.keys(e).length > 0)
    return Object.keys(e).length === 0
  }

  const result: CalcResult | null = useMemo(() => {
    const amountNum = parseAmount(form.amount)
    if (Number.isNaN(amountNum) || !amountNum || form.percent === '') return null
    const tip = amountNum * (Number(form.percent) / 100)
    const total = amountNum + tip
    return { tip, total }
  }, [form])

  const formatted = useMemo(() => {
    if (!result) return null
    return {
      tip: currency.format(result.tip),
      total: currency.format(result.total)
    }
  }, [result])

  function submit(): boolean {
    return validate()
  }

  function reset() {
    setForm({ amount: '', percent: '' })
    setErrors({})
    setShowAlert(false)
  }

  return {
    form,
    errors,
    showAlert,
    setAmount,
    setPercent,
    submit,
    reset,
    result,
    formatted
  }
}
