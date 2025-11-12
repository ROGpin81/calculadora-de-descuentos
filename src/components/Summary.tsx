import React from 'react';

interface Props {
  subtotal: string;
  discountPercent: number;
  discountValue: string;
  total: string;
}

const Summary: React.FC<Props> = ({ subtotal, discountPercent, discountValue, total }) => {
  return (
    <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-slate-600">Subtotal</span>
        <span className="font-semibold">{subtotal}</span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-slate-600">{`Descuento ${discountPercent}%`}</span>
        <span className="font-semibold">{discountValue}</span>
      </div>

      <div className="h-px bg-slate-200" />

      <div className="flex items-center justify-between text-lg">
        <span className="font-semibold text-slate-800">Total a Pagar</span>
        <span className="font-bold">{total}</span>
      </div>
    </div>
  );
};

export default Summary;
