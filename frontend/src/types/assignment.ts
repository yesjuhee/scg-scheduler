import type { DayOfWeek, TimeSlot } from './availability'

export interface AssignmentResponse {
  id: number
  memberId: number
  memberName: string
  dayOfWeek: DayOfWeek
  timeSlot: TimeSlot
  semester: string
  isConfirmed: boolean
  assignedAt: string
}

export interface AssignmentCreateRequest {
  memberId: number
  dayOfWeek: DayOfWeek
  timeSlot: TimeSlot
  semester: string
}
