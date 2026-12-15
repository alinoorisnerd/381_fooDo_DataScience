import type {Cuisine} from '../data/heatmap'
import {formatGap} from '../utils/gap'
import type {ZipScore} from '../utils/gap'

interface TopPicksProps {
  cuisine: Cuisine
  picks: ZipScore[]
  myZip: string
}

const RANK_COLOURS = ['bg-chomp-orange', 'bg-chomp-teal', 'bg-chomp-plum']

const TopPicks = ({cuisine, picks, myZip}: TopPicksProps) => {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">Best places for {cuisine} food</h2>
      <p className="mt-1 text-chomp-muted">The 3 ZIP codes with the biggest gap.</p>

      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {picks.map((pick, index) => (
          <li key={pick.zip} className="flex flex-col rounded-2xl bg-chomp-panel p-5">
            <div className="flex items-center justify-between">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg font-extrabold ${RANK_COLOURS[index]}`}
              >
                {index + 1}
              </span>
              {pick.zip === myZip && (
                <span className="rounded-full bg-chomp-gold px-3 py-1 text-xs font-bold text-chomp-night">
                  Your ZIP
                </span>
              )}
            </div>
            <h3 className="mt-4 text-xl font-bold">{pick.neighborhood}</h3>
            <p className="text-sm text-chomp-muted">
              {pick.zip}, {pick.borough}
            </p>
            <p className="mt-4 text-4xl font-extrabold text-chomp-gold">{formatGap(pick.gap)}</p>
            <p className="text-sm text-chomp-muted">
              points: {pick.share}% here vs {pick.peerShare}% in look-alikes
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default TopPicks
