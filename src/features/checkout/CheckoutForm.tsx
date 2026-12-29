import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, QrCode } from "lucide-react";

import { checkoutSchema } from "./checkoutSchema";
import type { CheckoutData } from "./checkoutSchema";
import type { Product } from "../catalog/products";
import { formatCurrency } from "../../utils/currency";
import { mockPaymentGateway } from "../payment/mockPaymentGateway";
import { PaymentFeedback } from "../payment/PaymentFeedback";

import type { PaymentResponse, PaymentResult } from "../payment/payment.types";

interface CheckoutFormProps {
  product: Product;
  onProcessingChange: (processing: boolean) => void;
}

const inputClass =
  "w-full rounded-lg border border-stone-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-[#66734E] aria-[invalid=true]:border-red-500";

export function CheckoutForm({
  product,
  onProcessingChange,
}: CheckoutFormProps) {
  const [payment, setPayment] = useState<PaymentResponse | null>(null);
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      quantity: 1,
    },
  });

  const quantity = useWatch({
    control,
    name: "quantity",
  });

  const validQuantity =
    Number.isInteger(quantity) && quantity >= 1 && quantity <= 10;

  const total = validQuantity ? product.priceInCents * quantity : 0;

  async function onSubmit(data: CheckoutData) {
    setPaymentError(null);
    onProcessingChange(true);

    try {
      const response = await mockPaymentGateway.createPayment({
        amount: (product.priceInCents * data.quantity) / 100,
        currency: "BRL",
        method: "pix",
        reference: crypto.randomUUID(),
        name: data.name,
        email: data.email,
      });

      setPayment(response);
    } catch {
      setPaymentError(
        "Não foi possível iniciar o pagamento de teste. Tente novamente.",
      );
    } finally {
      onProcessingChange(false);
    }
  }

  async function handlePaymentResult(status: PaymentResult) {
    if (!payment || processing || payment.status !== "pending") {
      return;
    }

    setProcessing(true);
    onProcessingChange(true);
    setPaymentError(null);

    try {
      const response = await mockPaymentGateway.simulateResult(payment, status);

      setPayment(response);
    } catch {
      setPaymentError("Não foi possível concluir a simulação.");
    } finally {
      setProcessing(false);
      onProcessingChange(false);
    }
  }

  if (payment) {
    return (
      <PaymentFeedback
        payment={payment}
        processing={processing}
        error={paymentError}
        onResolve={handlePaymentResult}
        onReset={() => {
          setPayment(null);
          setPaymentError(null);
        }}
      />
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid items-start gap-8 lg:grid-cols-[1fr_380px]"
    >
      <section className="space-y-6 rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <div>
          <h2 className="text-xl font-semibold">Seus dados</h2>

          <p className="mt-2 text-sm text-stone-600">
            Utilize somente dados fictícios neste ambiente.
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium">
            Nome completo
          </label>

          <input
            id="name"
            autoComplete="name"
            placeholder="Ex.: Maria da Silva"
            className={inputClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />

          {errors.name && (
            <p id="name-error" role="alert" className="text-sm text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium">
            E-mail
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="exemplo@email.com"
            className={inputClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />

          {errors.email && (
            <p id="email-error" role="alert" className="text-sm text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-3 border-t border-stone-200 pt-6">
          <h2 className="text-xl font-semibold">Método de pagamento</h2>

          <div className="flex items-center gap-4 rounded-xl border border-[#66734E] bg-[#66734E]/5 p-4">
            <QrCode size={28} aria-hidden="true" />

            <div>
              <p className="font-medium">Pix</p>

              <p className="text-sm text-stone-600">
                Pagamento simulado para demonstração.
              </p>
            </div>
          </div>
        </div>
      </section>

      <aside className="space-y-5 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Resumo do pedido</h2>

        <div className="flex items-center gap-4">
          <img
            src={product.image}
            alt={`Embalagem do café ${product.name}`}
            className="h-20 w-20 rounded-lg object-cover"
          />

          <div>
            <p className="font-medium">{product.name}</p>

            <p className="text-sm text-stone-600">
              {product.weight} · {product.intensity}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="quantity" className="block text-sm font-medium">
            Quantidade
          </label>

          <input
            id="quantity"
            type="number"
            min={1}
            max={10}
            step={1}
            className={inputClass}
            aria-invalid={!!errors.quantity}
            aria-describedby={errors.quantity ? "quantity-error" : undefined}
            {...register("quantity", {
              valueAsNumber: true,
            })}
          />

          {errors.quantity && (
            <p
              id="quantity-error"
              role="alert"
              className="text-sm text-red-600"
            >
              {errors.quantity.message}
            </p>
          )}
        </div>

        <div className="flex justify-between text-sm">
          <span>Valor unitário</span>
          <span>{formatCurrency(product.priceInCents)}</span>
        </div>

        <div className="flex items-center justify-between border-t border-stone-200 pt-4">
          <span className="font-semibold">Total</span>

          <strong className="text-2xl">
            {validQuantity ? formatCurrency(total) : "—"}
          </strong>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-lg bg-[#38251C] px-4 py-4 font-semibold text-white transition hover:bg-[#55392C] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Iniciando pagamento de teste..."
            : "Iniciar pagamento de teste"}
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-stone-600">
          <ShieldCheck size={16} aria-hidden="true" />
          Nenhuma cobrança real será realizada.
        </div>

        {paymentError && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {paymentError}
          </p>
        )}
      </aside>
    </form>
  );
}
