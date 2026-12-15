import SquareGrid from './SquareGrid'

interface HeaderProps {
  onHome: () => void
}

const Header = ({onHome}: HeaderProps) => {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <button
          onClick={onHome}
          className="flex items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chomp-gold"
        >
          <SquareGrid size="sm" />
          <span className="text-xl font-extrabold tracking-tight">FooDo</span>
        </button>
        <p className="hidden text-sm text-chomp-muted sm:block">
          Find what your neighborhood is missing
        </p>
      </div>
    </header>
  )
}

export default Header
