import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { products } from "../features/catalog/products";
import { CheckoutForm } from "../features/checkout/CheckoutForm";

interface CheckoutProps {
  paymentProcessing: boolean;
  onProcessingChange: (processing: boolean) => void;
}

export function Checkout({
  paymentProcessing,
  onProcessingChange,
}: CheckoutProps) {
  const { productId } = useParams();

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-2xl font-bold">Produto não encontrado</h1>

        <Link to="/" className="mt-4 inline-block underline">
          Voltar ao catálogo
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10 md:py-12">
      {paymentProcessing ? (
        <span
          aria-disabled="true"
          className="mb-6 inline-flex cursor-not-allowed items-center gap-2 text-sm opacity-50"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar ao catálogo
        </span>
      ) : (
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar ao catálogo
        </Link>
      )}

      <h1 className="text-3xl font-bold md:text-4xl">Finalizar pedido</h1>

      <p className="mt-2 mb-8 text-stone-600">
        Confira seu pedido e preencha os dados para continuar.
      </p>

      <CheckoutForm
        key={product.id}
        product={product}
        onProcessingChange={onProcessingChange}
      />
    </main>
  );
}
