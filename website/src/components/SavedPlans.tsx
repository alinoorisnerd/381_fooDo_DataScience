import {useAppDispatch, useAppSelector} from '../hooks'
import {planOpened, selectPlans} from '../features/plansSlice'
import {findArea} from '../data/heatmap'

interface SavedPlansProps {
  onOpenPlan: () => void
}

const SavedPlans = ({onOpenPlan}: SavedPlansProps) => {
  const dispatch = useAppDispatch()
  const plans = useAppSelector(selectPlans)

  if (plans.length === 0) {
    return null
  }

  const handleOpen = (id: string) => {
    dispatch(planOpened(id))
    onOpenPlan()
  }

  return (
    <section className="mt-12">
      <h2 className="text-lg font-semibold">Your saved plans</h2>
      <ul className="mt-4 divide-y divide-white/10 overflow-hidden rounded-xl bg-chomp-panel">
        {plans.map((plan) => (
          <li key={plan.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">
                {plan.cuisine} in {plan.zip}
                <span className="font-normal text-chomp-muted">
                  {' '}
                  ({findArea(plan.zip)?.neighborhood ?? 'unknown area'})
                </span>
              </p>
              <p className="text-xs text-chomp-muted">
                Saved by {plan.name} on {new Date(plan.savedAt).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={() => handleOpen(plan.id)}
              className="rounded-lg border border-chomp-teal px-4 py-2 text-sm font-semibold text-white hover:bg-chomp-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chomp-gold"
            >
              Open
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default SavedPlans
