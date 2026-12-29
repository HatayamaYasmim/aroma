import { Coffee, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from './products'
import { formatCurrency } from '../../utils/currency'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#38251C]/10 bg-white">
      <div className="flex h-56 items-center justify-center bg-[#E8D9C8]">
        <Coffee
          size={80}
          strokeWidth={1}
          className="text-[#38251C]"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <span className="text-sm text-[#66734E]">
          {product.intensity} · {product.weight}
        </span>

        <h2 className="text-xl font-semibold">
          {product.name}
        </h2>

        <p className="flex-1 text-sm text-stone-600">
          {product.description}
        </p>

        <strong className="text-2xl">
          {formatCurrency(product.priceInCents)}
        </strong>

        <Link
          to={`/checkout/${product.id}`}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#38251C] px-4 py-3 font-medium text-white transition hover:bg-[#55392C]"
        >
          Comprar
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}