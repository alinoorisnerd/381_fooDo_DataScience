import {findArea} from '../data/heatmap'
import type {Cuisine} from '../data/heatmap'
import {formatGap, verdictFor} from '../utils/gap'
import type {Verdict, ZipScore} from '../utils/gap'

interface MyZipCardProps {
  cuisine: Cuisine
  score: ZipScore
}

interface VerdictStyle {
  label: string
  badge: string
  message: (cuisine: Cuisine) => string
}

const VERDICTS: Record<Verdict, VerdictStyle> = {
  strong: {
    label: 'Strong lead',
    badge: 'bg-chomp-teal',
    message: (cuisine) =>
      `Good news. ${cuisine} food is clearly underrepresented here compared with places like it.`,
  },
  'some-room': {
    label: 'Some room',
    badge: 'bg-chomp-gold text-chomp-night',
    message: (cuisine) =>
      `There is a little room for ${cuisine} food here, but the places below have a bigger gap.`,
  },
  crowded: {
    label: 'Already common',
    badge: 'bg-chomp-orange',
    message: (cuisine) =>
      `${cuisine} food is already as common here as in similar places. Look at the places below instead.`,
  },
}

const MyZipCard = ({cuisine, score}: MyZipCardProps) => {
  const verdict = VERDICTS[verdictFor(score.gap)]
  const peerNames = score.peers.map((zip) => `${zip} ${findArea(zip)?.neighborhood ?? ''}`.trim())

  return (
    <article className="mt-8 rounded-2xl bg-chomp-mist p-5 text-chomp-night sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Your ZIP code</p>
          <h2 className="text-2xl font-extrabold">
            {score.zip} {score.neighborhood}
            <span className="ml-2 text-base font-normal text-gray-500">{score.borough}</span>
          </h2>
        </div>
        <span className={`rounded-full px-4 py-1.5 text-sm font-bold text-white ${verdict.badge}`}>
          {verdict.label}
        </span>
      </div>

      <p className="mt-4 text-lg">{verdict.message(cuisine)}</p>

      <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-white p-3">
          <dt className="text-xs text-gray-500 sm:text-sm">Share here</dt>
          <dd className="text-2xl font-extrabold sm:text-3xl">{score.share}%</dd>
        </div>
        <div className="rounded-xl bg-white p-3">
          <dt className="text-xs text-gray-500 sm:text-sm">Look-alikes</dt>
          <dd className="text-2xl font-extrabold sm:text-3xl">{score.peerShare}%</dd>
        </div>
        <div className="rounded-xl bg-white p-3">
          <dt className="text-xs text-gray-500 sm:text-sm">Gap</dt>
          <dd className="text-2xl font-extrabold text-chomp-orange sm:text-3xl">{formatGap(score.gap)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-gray-600">Compared with {peerNames.join(', ')}.</p>
    </article>
  )
}

export default MyZipCard
