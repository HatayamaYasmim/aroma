import { ArrowDown } from "lucide-react";
import { products } from "../features/catalog/products";
import { ProductCard } from "../features/catalog/ProductCard";

export function Home() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#38251C] px-6 py-16 text-[#F5EFE5] md:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat"
          style={{
            backgroundImage: "url('/images/coffee-beans.jpg')",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#38251C]/75 md:bg-transparent md:bg-linear-to-r md:from-[#38251C]/95 md:via-[#38251C]/70 md:to-transparent"
        />

        <div className="mx-auto max-w-7xl">
          <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Seu dia começa com um bom café.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#F5EFE5]/90">
            Descubra novos aromas e sabores em nossa seleção de cafés especiais.
          </p>

          <a
            href="#catalogo"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#F5EFE5] px-6 py-3 font-semibold text-[#38251C] transition hover:bg-white"
          >
            Conhecer os cafés
            <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section
        id="catalogo"
        aria-labelledby="catalog-heading"
        className="mx-auto max-w-7xl scroll-mt-6 px-6 py-12 md:py-16"
      >
        <h2
          id="catalog-heading"
          className="mb-8 font-serif text-3xl font-semibold md:text-4xl"
        >
          Nossos cafés
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <footer className="border-t border-[#38251C]/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
          <span className="font-serif text-lg font-bold">Aroma</span>

          <p className="text-sm text-stone-600">
            Loja fictícia · Projeto demonstrativo sem cobranças reais.
          </p>
        </div>
      </footer>
    </main>
  );
}
