export type DayOfWeek = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI'
export type TimeSlot = 'SLOT_1' | 'SLOT_2' | 'SLOT_3' | 'SLOT_4' | 'SLOT_5'

export interface Availability {
  id: number
  memberId: number
  memberName: string
  dayOfWeek: DayOfWeek
  timeSlot: TimeSlot
  isPreferred: boolean
  semester: string
}

export interface SlotRequest {
  dayOfWeek: DayOfWeek
  timeSlot: TimeSlot
  isPreferred: boolean
}

export interface AvailabilitySaveRequest {
  semester: string
  slots: SlotRequest[]
}
