import { Coffee } from 'lucide-react'
import { Link } from 'react-router-dom'

interface HeaderProps {
  navigationDisabled: boolean
}

export function Header({ navigationDisabled }: HeaderProps) {
  const brand = (
    <>
      <Coffee size={28} aria-hidden="true" />
      Aroma
    </>
  )

  return (
    <header className="border-b border-[#38251C]/10 bg-[#F5EFE5]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {navigationDisabled ? (
          <span
            aria-disabled="true"
            className="flex cursor-not-allowed items-center gap-2 text-2xl font-bold opacity-50"
          >
            {brand}
          </span>
        ) : (
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-[#38251C]"
          >
            {brand}
          </Link>
        )}

        <span className="text-sm text-[#38251C]/70">
          Cafés especiais
        </span>
      </div>
    </header>
  )
}