import MyZipCard from './MyZipCard'
import TopPicks from './TopPicks'
import RankingList from './RankingList'
import MissingHere from './MissingHere'
import HeatMap from './HeatMap'
import ActOnGaps from './ActOnGaps'
import {findArea} from '../data/heatmap'
import {useAppSelector} from '../hooks'
import {selectCurrentPlan, selectMyScore, selectRanking} from '../features/plansSlice'

interface ResultsProps {
  onNewPlan: () => void
  onHome: () => void
}

const Results = ({onNewPlan, onHome}: ResultsProps) => {
  const plan = useAppSelector(selectCurrentPlan)
  const ranking = useAppSelector(selectRanking)
  const myScore = useAppSelector(selectMyScore)
  const area = plan ? findArea(plan.zip) : undefined

  if (!plan || !myScore || !area) {
    return (
      <section className="pt-16 text-center">
        <p className="text-lg">I could not find that plan.</p>
        <button
          onClick={onHome}
          className="mt-6 rounded-lg bg-chomp-orange px-6 py-3 font-semibold"
        >
          Back to start
        </button>
      </section>
    )
  }

  return (
    <section className="pt-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-chomp-gold">
        Plan saved
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
        {plan.name}, here is where {plan.cuisine} food is missing
      </h1>

      <MyZipCard cuisine={plan.cuisine} score={myScore} />
      <TopPicks cuisine={plan.cuisine} picks={ranking.slice(0, 3)} myZip={plan.zip} />
      <RankingList cuisine={plan.cuisine} ranking={ranking} myZip={plan.zip} />
      <MissingHere area={area} />
      <HeatMap myZip={plan.zip} cuisine={plan.cuisine} />
      <ActOnGaps />

      <div className="mt-10 rounded-xl bg-chomp-panel p-5 text-sm text-chomp-muted">
        <p className="font-semibold text-white">How the gap score works</p>
        <p className="mt-1">
          Gap = the cuisine's average share in the 3 most similar ZIP codes, minus its
          share in this ZIP code. Similar means the closest mix of the other 9 cuisines.
          A big positive gap means places like this one have much more of your food.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={onNewPlan}
          className="rounded-lg bg-chomp-orange px-6 py-3 font-semibold hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chomp-gold"
        >
          Try another plan
        </button>
        <button
          onClick={onHome}
          className="rounded-lg border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chomp-gold"
        >
          Back to start
        </button>
      </div>
    </section>
  )
}

export default Results
