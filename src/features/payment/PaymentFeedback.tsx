import {
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  LoaderCircle,
  Ban,
} from 'lucide-react'

import type {
  PaymentResponse,
  PaymentResult,
} from './payment.types'

import { formatCurrency } from '../../utils/currency'

interface PaymentFeedbackProps {
  payment: PaymentResponse
  processing: boolean
  error: string | null
  onResolve: (status: PaymentResult) => Promise<void>
  onReset: () => void
}

const feedback = {
  pending: {
    icon: Clock,
    title: 'Pagamento de teste iniciado',
    description: 'Selecione um cenário para finalizar a simulação.',
    color: 'text-amber-700',
  },
  approved: {
    icon: CheckCircle2,
    title: 'Sucesso simulado',
    description: 'O cenário de sucesso foi concluído. Nenhum valor foi cobrado.',
    color: 'text-green-700',
  },
  declined: {
    icon: XCircle,
    title: 'Pagamento recusado na simulação',
    description: 'O cenário de recusa foi demonstrado.',
    color: 'text-red-700',
  },
  failed: {
    icon: AlertCircle,
    title: 'Falha simulada',
    description: 'Ocorreu uma falha no cenário de teste.',
    color: 'text-red-700',
  },
  cancelled: {
    icon: Ban,
    title: 'Simulação cancelada',
    description: 'O fluxo foi cancelado sem realizar cobrança.',
    color: 'text-stone-600',
  },
}

export function PaymentFeedback({
  payment,
  processing,
  error,
  onResolve,
  onReset,
}: PaymentFeedbackProps) {
  const current = feedback[payment.status]
  const StatusIcon = current.icon

  const buttonClass =
    'cursor-pointer rounded-lg border border-stone-300 px-4 py-3 text-sm font-medium transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50'

  return (
    <section className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-sm md:p-10">
      <div className="mb-6 rounded-lg bg-amber-50 p-3 text-center text-sm font-medium text-amber-800">
        Ambiente de demonstração — Mock local
      </div>

      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-4 text-center"
      >
        {processing ? (
          <LoaderCircle
            size={56}
            className="animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          <StatusIcon
            size={56}
            className={current.color}
            aria-hidden="true"
          />
        )}

        <h2 className={`text-2xl font-bold ${current.color}`}>
          {processing ? 'Processando simulação...' : current.title}
        </h2>

        <p className="text-sm text-stone-600">
          {current.description}
        </p>
      </div>

      <div className="my-6 space-y-3 rounded-xl bg-stone-50 p-4">
        <div className="flex justify-between gap-4">
          <span className="text-sm text-stone-600">Valor do teste</span>

          <strong>
            {formatCurrency(Math.round(payment.amount * 100))}
          </strong>
        </div>

        <div>
          <p className="text-sm text-stone-600">Identificador</p>

          <p className="mt-1 text-xs break-all">
            {payment.id}
          </p>
        </div>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {payment.status === 'pending' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={processing}
            onClick={() => void onResolve('approved')}
            className={buttonClass}
          >
            Simular sucesso
          </button>

          <button
            type="button"
            disabled={processing}
            onClick={() => void onResolve('declined')}
            className={buttonClass}
          >
            Simular recusa
          </button>

          <button
            type="button"
            disabled={processing}
            onClick={() => void onResolve('failed')}
            className={buttonClass}
          >
            Simular falha
          </button>

          <button
            type="button"
            disabled={processing}
            onClick={() => void onResolve('cancelled')}
            className={buttonClass}
          >
            Cancelar simulação
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onReset}
          className="w-full cursor-pointer rounded-lg bg-[#38251C] px-4 py-3 font-medium text-white"
        >
          Realizar novo teste
        </button>
      )}
    </section>
  )
}