export interface Program {
  id: string
  name: string
  startDate: string
  website?: string
  twitterHandle?: string
  assets: Asset[]
  createdAt: string
}

export interface Asset {
  id: string
  type: AssetType
  identifier: string
  description: string
  bountyEligibility: BountyEligibility
}

export type AssetType = 'WEB' | 'MOBILE'
export type BountyEligibility = 'ELIGIBLE' | 'INELIGIBLE'

export interface Subscription {
  id: string
  name: string
  endDate: string
  available: number
  consumed: number
  total: number
}

export interface CreateProgramFormData {
  name: string
  startDate: Date
  website?: string
  twitterHandle?: string
  assets: Omit<Asset, 'id'>[]
}

export interface AssetFormData {
  type: AssetType
  identifier: string
  description: string
  bountyEligibility: BountyEligibility
}