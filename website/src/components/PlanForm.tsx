import {useState} from 'react'
import type {ChangeEvent, FocusEvent, FormEvent} from 'react'
import {useAppDispatch, useAppSelector} from '../hooks'
import {savePlan, selectLatestName} from '../features/plansSlice'
import {CUISINES, ZIP_AREAS} from '../data/heatmap'
import {validate} from '../utils/validate'
import type {PlanField, PlanValues} from '../utils/validate'

interface PlanFormProps {
  onSaved: () => void
  onCancel: () => void
}

type Touched = Partial<Record<PlanField, boolean>>

const ALL_TOUCHED: Touched = {name: true, zip: true, cuisine: true}

const PlanForm = ({onSaved, onCancel}: PlanFormProps) => {
  const dispatch = useAppDispatch()
  const latestName = useAppSelector(selectLatestName)

  const [values, setValues] = useState<PlanValues>({
    name: latestName ?? '',
    zip: '',
    cuisine: '',
  })
  const [touched, setTouched] = useState<Touched>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const errors = validate(values)

  const showError = (field: PlanField) => (touched[field] ? errors[field] : undefined)

  const fieldClass = (field: PlanField) => {
    const base = 'mt-1 w-full rounded-lg border-2 bg-white px-3 py-2.5 text-chomp-night'
    return showError(field)
      ? `${base} border-red-600 bg-red-50`
      : `${base} border-gray-300 focus:border-chomp-teal`
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setValues({...values, [event.target.name]: event.target.value})
  }

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTouched({...touched, [event.target.name]: true})
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched(ALL_TOUCHED)

    if (Object.keys(errors).length > 0 || values.cuisine === '') {
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      await dispatch(
        savePlan({name: values.name.trim(), zip: values.zip.trim(), cuisine: values.cuisine})
      ).unwrap()
      onSaved()
    } catch (err) {
      setSubmitError(
        typeof err === 'string' ? err : 'Something went wrong. Your answers are still here, so try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto max-w-xl pt-10">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Tell me about your restaurant</h1>
      <p className="mt-2 text-chomp-muted">Three answers and I will show you where your food is missing.</p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 space-y-5 rounded-2xl bg-chomp-mist p-5 text-chomp-night sm:p-8"
      >
        <div>
          <label htmlFor="name" className="font-semibold">Your name</label>
          <input
            required
            maxLength={40}
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError('name') ? true : undefined}
            aria-describedby={showError('name') ? 'name-error' : undefined}
            className={fieldClass('name')}
          />
          {showError('name') && (
            <p id="name-error" className="mt-1 text-sm text-red-700">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="zip" className="font-semibold">Restaurant ZIP code</label>
          <input
            required
            maxLength={5}
            id="zip"
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            list="zip-options"
            value={values.zip}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError('zip') ? true : undefined}
            aria-describedby={showError('zip') ? 'zip-error zip-hint' : 'zip-hint'}
            className={fieldClass('zip')}
          />
          <datalist id="zip-options">
            {ZIP_AREAS.map((area) => (
              <option key={area.zip} value={area.zip}>{area.neighborhood}</option>
            ))}
          </datalist>
          {showError('zip') && (
            <p id="zip-error" className="mt-1 text-sm text-red-700">{errors.zip}</p>
          )}
          <p id="zip-hint" className="mt-1 text-xs text-gray-600">
            I have data for {ZIP_AREAS.map((area) => area.zip).join(', ')}.
          </p>
        </div>

        <div>
          <label htmlFor="cuisine" className="font-semibold">Cuisine you want to serve</label>
          <select
            required
            id="cuisine"
            name="cuisine"
            value={values.cuisine}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError('cuisine') ? true : undefined}
            aria-describedby={showError('cuisine') ? 'cuisine-error' : undefined}
            className={fieldClass('cuisine')}
          >
            <option value="">Choose a cuisine</option>
            {CUISINES.map((cuisine) => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
          {showError('cuisine') && (
            <p id="cuisine-error" className="mt-1 text-sm text-red-700">{errors.cuisine}</p>
          )}
        </div>

        {submitError && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{submitError}</p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-5 py-2.5 font-semibold text-chomp-night hover:bg-gray-200"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-chomp-orange px-6 py-2.5 font-semibold text-white hover:brightness-110 disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : 'Save and show me'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default PlanForm
