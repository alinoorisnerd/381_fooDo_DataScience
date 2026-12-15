type GridSize = 'sm' | 'lg'

interface SquareGridProps {
  size?: GridSize
}

const COLOURS = [
  'bg-chomp-orange',
  'bg-chomp-teal-dark',
  'bg-chomp-slate',
  'bg-chomp-gold-dark',
  'bg-chomp-plum',
  'bg-chomp-gold-dark',
  'bg-chomp-slate',
  'bg-chomp-slate-light',
  'bg-chomp-gold-dark',
  'bg-chomp-rust',
  'bg-chomp-gold',
  'bg-chomp-teal-dark',
  'bg-chomp-slate',
  'bg-chomp-gold',
  'bg-chomp-plum',
  'bg-chomp-rust',
  'bg-chomp-teal',
  'bg-chomp-rust',
  'bg-chomp-plum',
  'bg-chomp-plum',
]

const SquareGrid = ({size = 'lg'}: SquareGridProps) => {
  const isSmall = size === 'sm'
  const colours = isSmall ? [COLOURS[0], COLOURS[1], COLOURS[10], COLOURS[4]] : COLOURS

  return (
    <div
      aria-hidden="true"
      className={isSmall ? 'grid grid-cols-2 gap-0.5' : 'grid grid-cols-4 gap-2 sm:gap-3'}
    >
      {colours.map((colour, index) => (
        <span
          key={index}
          className={`${colour} ${
            isSmall ? 'h-3 w-3 rounded-sm' : 'h-10 w-10 rounded-lg sm:h-14 sm:w-14'
          }`}
        />
      ))}
    </div>
  )
}

export default SquareGrid
