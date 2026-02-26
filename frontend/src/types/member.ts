export interface Member {
  id: number
  name: string
  cohort: number
  isActive: boolean
  isScheduleConfirmed: boolean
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
