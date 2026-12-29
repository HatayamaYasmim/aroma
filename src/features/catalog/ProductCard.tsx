import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "./products";
import { formatCurrency } from "../../utils/currency";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#38251C]/10 bg-white transition-shadow hover:shadow-lg">
      <div className="overflow-hidden bg-[#E8D9C8]">
        <img
          src={product.image}
          alt={`Embalagem do café ${product.name}`}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <span className="text-xs font-medium tracking-wider text-[#66734E] uppercase">
          {product.intensity} · {product.weight}
        </span>

        <h2 className="font-serif text-2xl font-semibold">{product.name}</h2>

        <p className="flex-1 text-sm leading-relaxed text-stone-600">
          {product.description}
        </p>

        <strong className="text-2xl">
          {formatCurrency(product.priceInCents)}
        </strong>

        <Link
          to={`/checkout/${product.id}`}
          aria-label={`Comprar ${product.name}`}
          className="flex items-center justify-between rounded-lg bg-[#38251C] px-4 py-3 font-medium text-white transition hover:bg-[#55392C]"
        >
          Comprar
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
