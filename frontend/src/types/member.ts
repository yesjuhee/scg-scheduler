export interface Member {
  id: string
  name: string
  cohort: number
  isActive: boolean
  createdAt: string
}

export interface MemberCreateRequest {
  name: string
  cohort: number
}

export interface MemberUpdateRequest {
  name: string
  cohort: number
}
