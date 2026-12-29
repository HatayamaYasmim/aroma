import { Coffee } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="border-b border-[#38251C]/10 bg-[#F5EFE5]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-[#38251C]"
        >
          <Coffee size={28} aria-hidden="true" />
          Aroma
        </Link>

        <span className="text-sm text-[#38251C]/70">
          Cafés especiais
        </span>
      </div>
    </header>
  )
}