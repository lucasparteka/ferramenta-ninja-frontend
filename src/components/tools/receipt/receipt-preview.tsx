"use client";

import {
  formatLocationLine,
  formatReceiptBody,
  formatValor,
} from "@/lib/receipt/format";
import type { ReceiptFormValues } from "./receipt-client";

type ReceiptPreviewProps = {
  values: ReceiptFormValues;
};

export function ReceiptPreview({ values }: ReceiptPreviewProps) {
  const isEmpty = !values.nomePagador.trim() || !values.valor;

  if (isEmpty) {
    return (
      <div className="flex min-h-100 items-center justify-center rounded-md border border-dashed border-gray-400 bg-muted/30 p-8">
        <p className="text-sm text-muted-foreground">
          Preencha os campos obrigatórios para visualizar o recibo
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-white p-10 shadow-sm">
      <div className="space-y-6 font-[Arial,Helvetica,sans-serif] text-black">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-widest text-black font-[Arial,Helvetica,sans-serif]!">
            RECIBO
          </h2>
        </div>

        <hr className="border-gray-300" />

        <p className="text-sm leading-relaxed text-black">
          {formatReceiptBody(values)}
        </p>

        {values.formaPagamento && (
          <p className="text-xs text-black">
            Forma de pagamento: {values.formaPagamento}
          </p>
        )}

        <div className="pt-4">
          <p className="text-sm text-black">{formatLocationLine(values)}</p>
        </div>

        <div className="pt-6">
          <div className="w-56 border-t border-gray-800 pt-2">
            <p className="text-sm text-black">{values.nomeRecebedor}</p>
          </div>
        </div>

        <div className="flex justify-end">
          <p className="text-xs text-gray-700">
            R$ {formatValor(values.valor)}
          </p>
        </div>
      </div>
    </div>
  );
}
