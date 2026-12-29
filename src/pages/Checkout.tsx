import { Link, useParams } from 'react-router-dom'
import { products } from '../features/catalog/products'
import { formatCurrency } from '../utils/currency'

export function Checkout() {
  const { productId } = useParams()

  const product = products.find(
    (item) => item.id === productId
  )

  if (!product) {
    return (
      <main className="p-8">
        <h1>Produto não encontrado</h1>
        <Link to="/" className="underline">
          Voltar ao catálogo
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <Link to="/" className="text-sm underline">
        Voltar ao catálogo
      </Link>

      <h1 className="mt-6 text-3xl font-bold">Checkout</h1>

      <p className="mt-4">{product.name}</p>

      <strong>
        {formatCurrency(product.priceInCents)}
      </strong>
    </main>
  )
}