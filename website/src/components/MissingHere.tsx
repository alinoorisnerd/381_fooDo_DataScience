import type {ZipArea} from '../data/heatmap'
import {competitionFor, formatGap, rankCuisines} from '../utils/gap'
import type {Competition} from '../utils/gap'

interface MissingHereProps {
  area: ZipArea
}

const COMPETITION: Record<Competition, {label: string; badge: string}> = {
  low: {label: 'Low competition', badge: 'bg-chomp-teal'},
  medium: {label: 'Some competition', badge: 'bg-chomp-gold text-chomp-night'},
  high: {label: 'Crowded', badge: 'bg-chomp-orange'},
}

const MissingHere = ({area}: MissingHereProps) => {
  const top = rankCuisines(area).slice(0, 3)

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">What {area.zip} {area.neighborhood} is missing</h2>
      <p className="mt-1 text-chomp-muted">
        The 3 cuisines with the biggest gap in your ZIP code, whatever you planned to cook.
      </p>

      <div className="mt-5 overflow-x-auto rounded-2xl bg-chomp-panel">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-chomp-muted">
            <tr>
              <th className="p-4">Cuisine</th>
              <th className="p-4">Share here</th>
              <th className="p-4">Look-alikes</th>
              <th className="p-4">Gap (pts)</th>
              <th className="p-4">Competition</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {top.map((row) => {
              const competition = COMPETITION[competitionFor(row.share)]

              return (
                <tr key={row.cuisine}>
                  <td className="p-4 font-semibold">{row.cuisine}</td>
                  <td className="p-4 tabular-nums">{row.share}%</td>
                  <td className="p-4 tabular-nums">{row.peerShare}%</td>
                  <td className="p-4 font-bold tabular-nums text-chomp-gold">{formatGap(row.gap)}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${competition.badge}`}>
                      {competition.label}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-chomp-muted">
        Competition uses the share of this ZIP code's restaurants that already serve the
        cuisine: under 5% is low, 15% or more is crowded.
      </p>
    </section>
  )
}

export default MissingHere
