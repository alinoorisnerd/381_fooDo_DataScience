import {createAsyncThunk, createSelector, createSlice} from '@reduxjs/toolkit'
import type {PayloadAction} from '@reduxjs/toolkit'
import type {RootState} from '../store'
import type {NewPlan, Plan} from '../types'
import {readPlans, writePlans} from '../utils/storage'
import {rankZips} from '../utils/gap'

const MAX_SAVED = 5

interface PlansState {
  items: Plan[]
  currentId: string | null
}

const initialState: PlansState = {
  items: readPlans(),
  currentId: null,
}

const addToSaved = (items: Plan[], plan: Plan) => [plan, ...items].slice(0, MAX_SAVED)

export const savePlan = createAsyncThunk<
  Plan,
  NewPlan,
  {state: RootState; rejectValue: string}
>('plans/savePlan', async (newPlan, {getState, rejectWithValue}) => {
  const plan: Plan = {
    ...newPlan,
    id: String(Date.now()),
    savedAt: new Date().toISOString(),
  }

  try {
    writePlans(addToSaved(getState().plans.items, plan))
  } catch {
    return rejectWithValue(
      'I could not save your plan. Your browser might be blocking storage. Your answers are still here, so try again.'
    )
  }

  return plan
})

const plansSlice = createSlice({
  name: 'plans',

  initialState,

  reducers: {
    planOpened(state, action: PayloadAction<string>) {
      state.currentId = action.payload
    },
    planClosed(state) {
      state.currentId = null
    },
  },

  extraReducers: (builder) => {
    builder.addCase(savePlan.fulfilled, (state, action) => {
      state.items = addToSaved(state.items, action.payload)
      state.currentId = action.payload.id
    })
  },
})

export const {planOpened, planClosed} = plansSlice.actions

export const selectPlans = (state: RootState) => state.plans.items

export const selectLatestName = (state: RootState) =>
  state.plans.items[0]?.name ?? null

export const selectCurrentPlan = (state: RootState) =>
  state.plans.items.find((plan) => plan.id === state.plans.currentId) ?? null

export const selectRanking = createSelector([selectCurrentPlan], (plan) =>
  plan ? rankZips(plan.cuisine) : []
)

export const selectMyScore = createSelector(
  [selectRanking, selectCurrentPlan],
  (ranking, plan) => ranking.find((score) => score.zip === plan?.zip) ?? null
)

export default plansSlice.reducer
