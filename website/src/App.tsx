import {useState} from 'react'
import Header from './components/Header'
import Welcome from './components/Welcome'
import PlanForm from './components/PlanForm'
import Results from './components/Results'
import {useAppDispatch} from './hooks'
import {planClosed} from './features/plansSlice'
import type {Screen} from './types'

const App = () => {
  const dispatch = useAppDispatch()
  const [screen, setScreen] = useState<Screen>('welcome')

  const show = (next: Screen) => {
    setScreen(next)
    window.scrollTo(0, 0)
  }

  const goHome = () => {
    dispatch(planClosed())
    show('welcome')
  }

  return (
    <div className="flex min-h-screen flex-col bg-chomp-night text-white">
      <Header onHome={goHome} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 sm:px-6">
        {screen === 'welcome' && (
          <Welcome onStart={() => show('form')} onOpenPlan={() => show('results')} />
        )}
        {screen === 'form' && (
          <PlanForm onSaved={() => show('results')} onCancel={goHome} />
        )}
        {screen === 'results' && (
          <Results onNewPlan={() => show('form')} onHome={goHome} />
        )}
      </main>

      <footer className="border-t border-white/10 px-4 py-6 text-center text-xs text-chomp-muted">
        Data: NYC Open Data, DOHMH Restaurant Inspection Results, 2023 to 2025.
      </footer>
    </div>
  )
}

export default App
