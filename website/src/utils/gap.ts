import {CUISINES, ZIP_AREAS} from '../data/heatmap'
import type {Borough, Cuisine, ZipArea} from '../data/heatmap'

export interface ZipScore {
  zip: string
  neighborhood: string
  borough: Borough
  share: number
  peerShare: number
  gap: number
  peers: string[]
}

export type Verdict = 'strong' | 'some-room' | 'crowded'

const LOOK_ALIKE_COUNT = 3
const STRONG_GAP = 5

const round = (value: number) => Math.round(value * 10) / 10

const distance = (a: ZipArea, b: ZipArea, skip: Cuisine) => {
  const total = CUISINES.filter((cuisine) => cuisine !== skip).reduce(
    (sum, cuisine) => sum + (a.shares[cuisine] - b.shares[cuisine]) ** 2,
    0
  )
  return Math.sqrt(total)
}

export const findLookAlikes = (area: ZipArea, cuisine: Cuisine) =>
  ZIP_AREAS.filter((other) => other.zip !== area.zip)
    .map((other) => ({other, distance: distance(area, other, cuisine)}))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, LOOK_ALIKE_COUNT)
    .map(({other}) => other)

export const scoreZip = (area: ZipArea, cuisine: Cuisine): ZipScore => {
  const peers = findLookAlikes(area, cuisine)
  const peerShare =
    peers.reduce((sum, peer) => sum + peer.shares[cuisine], 0) / peers.length
  const share = area.shares[cuisine]

  return {
    zip: area.zip,
    neighborhood: area.neighborhood,
    borough: area.borough,
    share,
    peerShare: round(peerShare),
    gap: round(peerShare - share),
    peers: peers.map((peer) => peer.zip),
  }
}

export const rankZips = (cuisine: Cuisine) =>
  ZIP_AREAS.map((area) => scoreZip(area, cuisine)).sort((a, b) => b.gap - a.gap)

export const verdictFor = (gap: number): Verdict => {
  if (gap >= STRONG_GAP) {
    return 'strong'
  }
  return gap > 0 ? 'some-room' : 'crowded'
}

export const formatGap = (gap: number) =>
  gap > 0 ? `+${gap.toFixed(1)}` : gap.toFixed(1)

export interface CuisineScore {
  cuisine: Cuisine
  share: number
  peerShare: number
  gap: number
}

export const rankCuisines = (area: ZipArea): CuisineScore[] =>
  CUISINES.map((cuisine) => {
    const {share, peerShare, gap} = scoreZip(area, cuisine)
    return {cuisine, share, peerShare, gap}
  }).sort((a, b) => b.gap - a.gap)

export type Competition = 'low' | 'medium' | 'high'

export const competitionFor = (share: number): Competition => {
  if (share < 5) {
    return 'low'
  }
  return share < 15 ? 'medium' : 'high'
}
