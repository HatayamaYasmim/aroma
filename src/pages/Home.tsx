import { products } from '../features/catalog/products'
import { ProductCard } from '../features/catalog/ProductCard'

export function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <section className="mb-12">
        <p className="mb-3 text-sm font-medium tracking-widest text-[#66734E] uppercase">
          Cafés especiais
        </p>

        <h1 className="max-w-2xl text-4xl leading-tight font-bold md:text-6xl">
          Seu dia começa com um bom café.
        </h1>

        <p className="mt-5 max-w-xl text-lg text-stone-600">
          Descubra novos aromas e sabores em nossa seleção
          de cafés especiais.
        </p>
      </section>

      <section
        aria-label="Catálogo de cafés"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  )
}