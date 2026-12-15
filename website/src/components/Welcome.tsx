import SquareGrid from './SquareGrid'
import SavedPlans from './SavedPlans'
import HeatMap from './HeatMap'
import AboutData from './AboutData'
import {useAppSelector} from '../hooks'
import {selectLatestName} from '../features/plansSlice'

interface WelcomeProps {
  onStart: () => void
  onOpenPlan: () => void
}

interface Step {
  title: string
  text: string
}

const STEPS: Step[] = [
  {
    title: 'Tell me about you',
    text: 'Your name, the ZIP code you have in mind, and the food you want to cook.',
  },
  {
    title: 'I compare look-alikes',
    text: 'Each ZIP code is checked against the 3 ZIP codes with the most similar food scene.',
  },
  {
    title: 'See the gaps',
    text: 'You get the places where your cuisine is missing the most.',
  },
]

const Welcome = ({onStart, onOpenPlan}: WelcomeProps) => {
  const latestName = useAppSelector(selectLatestName)

  return (
    <section className="pt-10 sm:pt-16">
      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-chomp-gold">
            {latestName ? `Welcome back, ${latestName}` : 'Welcome to'}
          </p>
          <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-7xl">FooDo</h1>
          <p className="mt-4 text-lg text-chomp-muted sm:text-xl">
            Diners have plenty of apps. Restaurant openers do not. FooDo shows which
            cuisines each New York City neighborhood is missing, compared with
            neighborhoods like it.
          </p>
          <button
            onClick={onStart}
            className="mt-8 w-full rounded-lg bg-chomp-orange px-6 py-3 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chomp-gold sm:w-auto"
          >
            Find my spot
          </button>
        </div>
        <SquareGrid size="lg" />
      </div>

      <ol className="mt-14 grid gap-4 sm:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="rounded-xl bg-chomp-panel p-5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-chomp-teal text-sm font-bold">
              {index + 1}
            </span>
            <h2 className="mt-3 font-semibold">{step.title}</h2>
            <p className="mt-1 text-sm text-chomp-muted">{step.text}</p>
          </li>
        ))}
      </ol>

      <SavedPlans onOpenPlan={onOpenPlan} />
      <AboutData />
      <HeatMap />

      <p className="mt-10 text-sm italic text-chomp-muted">
        FooDo reports cuisines that are underrepresented. It does not promise profit.
      </p>
    </section>
  )
}

export default Welcome
