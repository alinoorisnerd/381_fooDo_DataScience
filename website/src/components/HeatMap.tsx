import {CUISINES, ZIP_AREAS} from '../data/heatmap'
import type {Cuisine} from '../data/heatmap'

interface HeatMapProps {
  myZip?: string
  cuisine?: Cuisine
}

const BIGGEST = Math.max(...ZIP_AREAS.flatMap((area) => CUISINES.map((c) => area.shares[c])))

const cellStyle = (share: number) => ({
  backgroundColor: `rgba(42, 157, 143, ${0.08 + (share / BIGGEST) * 0.92})`,
})

const HeatMap = ({myZip, cuisine}: HeatMapProps) => {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">Where each cuisine concentrates</h2>
      <p className="mt-1 text-chomp-muted">
        Rows are ZIP codes, columns are cuisines. Each number is the percent of that ZIP
        code's restaurants, and darker means a bigger share.
      </p>

      <div className="mt-5 overflow-x-auto rounded-2xl bg-chomp-panel p-4">
        <table className="w-full min-w-[44rem] border-separate border-spacing-0.5 text-center text-xs">
          <thead>
            <tr>
              <th className="p-2 text-left text-chomp-muted">ZIP</th>
              {CUISINES.map((c) => (
                <th
                  key={c}
                  className={`p-2 font-semibold ${c === cuisine ? 'text-chomp-gold' : 'text-chomp-muted'}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ZIP_AREAS.map((area) => {
              const isMine = area.zip === myZip

              return (
                <tr key={area.zip}>
                  <th
                    className={`whitespace-nowrap p-2 text-left font-semibold ${isMine ? 'text-chomp-gold' : ''}`}
                  >
                    {area.zip}
                    <span className="ml-1 hidden font-normal text-chomp-muted sm:inline">
                      {area.neighborhood}
                    </span>
                  </th>
                  {CUISINES.map((c) => {
                    const isFocus = isMine && c === cuisine

                    return (
                      <td
                        key={c}
                        style={cellStyle(area.shares[c])}
                        className={`rounded p-2 tabular-nums ${isFocus ? 'ring-2 ring-chomp-gold' : ''}`}
                      >
                        {area.shares[c]}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default HeatMap
