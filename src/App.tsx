import { useDiscountCalculator } from './hooks/useDiscountCalculator';
import Input from './components/Input';
import Summary from './components/Summary';
import './index.css';

export default function App() {
  const {
    values, errors, result, isComplete,
    mode, handleChange, calculate, toggleMode, formatCurrency,
  } = useDiscountCalculator('auto');

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow">
        <h1 className="mb-1 text-2xl font-bold tracking-tight">Calculadora de Descuentos</h1>
        <p className="mb-6 text-sm text-slate-600">
          Ingresa el precio de <strong>cinco</strong> productos. La etiqueta de <em>Descuento</em> se actualiza de forma dinámica.
        </p>

        {/* Modo de interacción */}
        <div className="mb-5 flex items-center justify-between rounded-lg bg-slate-100 p-3">
          <span className="text-sm text-slate-700">
            Modo de cálculo: <strong>{mode === 'auto' ? 'Automático' : 'Botón Calcular'}</strong>
          </span>
          <button
            onClick={toggleMode}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-200"
          >
            Cambiar a {mode === 'auto' ? 'Botón' : 'Automático'}
          </button>
        </div>

        {/* Formulario */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Input
              key={i}
              label={`Producto ${i + 1}`}
              name={`p${i + 1}`}
              placeholder="0.00"
              value={values.products[i] ?? ''}
              onChange={(val) => handleChange(i, val)}
              error={errors[`p${i + 1}`]}
            />
          ))}
        </div>

        {/* Botón para modo 'button' */}
        {mode === 'button' && (
          <div className="mt-5">
            <button
              onClick={calculate}
              className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!isComplete}
            >
              Calcular
            </button>
          </div>
        )}

        {/* Resultados */}
        {result && (
          <Summary
            subtotal={formatCurrency(result.subtotal)}
            discountPercent={result.discountPercent}
            discountValue={formatCurrency(result.discountValue)}
            total={formatCurrency(result.total)}
          />
        )}

        {/* Mensaje si faltan datos en modo botón */}
        {mode === 'button' && !result && !isComplete && (
          <p className="mt-4 text-sm text-slate-500">
            Completa los cinco productos para habilitar el cálculo.
          </p>
        )}
      </div>
    </main>
  );
}
