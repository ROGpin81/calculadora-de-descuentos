import { useMemo, useState } from 'react';
import type { FormValues, CalcResult, ValidationErrors, Mode } from '../types/purchase';

const HNL = new Intl.NumberFormat('es-HN', { style: 'currency', currency: 'HNL', maximumFractionDigits: 2 });

function toNumber(v: string | number): number {
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  // Reemplaza comas por puntos si el usuario escribe "10,50"
  const n = Number(String(v).replace(',', '.').trim());
  return isFinite(n) ? n : 0;
}

function getDiscountPercent(subtotal: number): number {
  // Rangos según enunciado:
  // L0.00–999.99 => 0%
  // L1,000.00–4,999.99 => 10%
  // L5,000.00–8,999.99 => 20%
  // L9,000.00–12,999.99 => 30%
  // L13,000.00 en adelante => 0%
  if (subtotal >= 1000 && subtotal <= 4999.99) return 10;
  if (subtotal >= 5000 && subtotal <= 8999.99) return 20;
  if (subtotal >= 9000 && subtotal <= 12999.99) return 30;
  if (subtotal >= 13000) return 0;
  return 0;
}

export function useDiscountCalculator(initialMode: Mode = 'auto') {
  // 5 productos
  const [values, setValues] = useState<FormValues>({ products: ['', '', '', '', ''] });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [mode, setMode] = useState<Mode>(initialMode);
  const [result, setResult] = useState<CalcResult | null>(null);

  const isComplete = useMemo(
    () => values.products.every((v) => String(v).trim() !== ''),
    [values.products]
  );

  function validate(current = values): boolean {
    const next: ValidationErrors = {};
    current.products.forEach((v, i) => {
      const key = `p${i + 1}`;
      if (String(v).trim() === '') {
        next[key] = 'Requerido';
      } else if (Number.isNaN(toNumber(v))) {
        next[key] = 'Debe ser numérico';
      } else if (toNumber(v) < 0) {
        next[key] = 'No puede ser negativo';
      }
    });
    setErrors(next);
    return Object.values(next).every((e) => e === undefined);
  }

  function calculate(): CalcResult | null {
    if (!validate()) return null;

    const numbers = values.products.map(toNumber);
    const subtotal = numbers.reduce((acc, n) => acc + n, 0);
    const discountPercent = getDiscountPercent(subtotal);
    const discountValue = +(subtotal * (discountPercent / 100)).toFixed(2);
    const total = +(subtotal - discountValue).toFixed(2);

    const res: CalcResult = { subtotal, discountPercent, discountValue, total };
    setResult(res);
    return res;
  }

  // Si el modo es "auto", recalcula al cambiar cualquier campo válido
  function handleChange(index: number, raw: string) {
    const next: FormValues = {
      products: values.products.map((v, i) => (i === index ? raw : v)),
    };
    setValues(next);

    if (mode === 'auto') {
      // No bloquea mientras escriben
      const ok = validate(next);
      if (ok) {
        // cálculo en caliente
        const numbers = next.products.map(toNumber);
        const subtotal = numbers.reduce((acc, n) => acc + n, 0);
        const discountPercent = getDiscountPercent(subtotal);
        const discountValue = +(subtotal * (discountPercent / 100)).toFixed(2);
        const total = +(subtotal - discountValue).toFixed(2);
        setResult({ subtotal, discountPercent, discountValue, total });
      } else {
        setResult(null);
      }
    }
  }

  function toggleMode() {
    setMode((m) => (m === 'auto' ? 'button' : 'auto'));
  }

  function formatCurrency(n: number) {
    return HNL.format(n);
  }

  return {
    values,
    errors,
    result,
    isComplete,
    mode,
    handleChange,
    calculate,
    toggleMode,
    formatCurrency,
  };
}
