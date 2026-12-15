import type {Cuisine} from '../data/heatmap'
import {formatGap} from '../utils/gap'
import type {ZipScore} from '../utils/gap'

interface RankingListProps {
  cuisine: Cuisine
  ranking: ZipScore[]
  myZip: string
}

const RankingList = ({cuisine, ranking, myZip}: RankingListProps) => {
  const biggest = Math.max(1, ...ranking.map((score) => Math.abs(score.gap)))

  const barWidth = (gap: number) => `${(Math.abs(gap) / biggest) * 100}%`

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">All 12 ZIP codes</h2>
      <p className="mt-1 text-chomp-muted">
        Bars to the right mean {cuisine} food is missing. Bars to the left mean it is
        already common.
      </p>

      <ol className="mt-5 space-y-2 rounded-2xl bg-chomp-panel p-4 sm:p-6">
        {ranking.map((score) => {
          const isMine = score.zip === myZip

          return (
            <li
              key={score.zip}
              className={`grid grid-cols-1 gap-2 rounded-lg p-2 sm:grid-cols-[12rem_1fr_4rem] sm:items-center ${
                isMine ? 'bg-white/10 ring-2 ring-chomp-gold' : ''
              }`}
            >
              <p className="text-sm">
                <span className="font-semibold">{score.zip}</span> {score.neighborhood}
                {isMine && <span className="ml-2 text-xs font-bold text-chomp-gold">YOU</span>}
              </p>

              <div className="flex items-center gap-2 sm:contents">
                <div className="grid h-4 flex-1 grid-cols-2">
                  <div className="flex justify-end border-r-2 border-white/40">
                    {score.gap < 0 && (
                      <span
                        className="h-full rounded-l bg-chomp-slate-light"
                        style={{width: barWidth(score.gap)}}
                      />
                    )}
                  </div>
                  <div className="flex">
                    {score.gap > 0 && (
                      <span
                        className="h-full rounded-r bg-chomp-teal"
                        style={{width: barWidth(score.gap)}}
                      />
                    )}
                  </div>
                </div>
                <p className="w-14 text-right text-sm font-bold tabular-nums sm:w-auto">
                  {formatGap(score.gap)}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default RankingList
