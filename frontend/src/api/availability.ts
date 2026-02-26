import { apiClient } from './client'
import type { Availability, AvailabilitySaveRequest } from '../types/availability'

export const availabilityApi = {
  getAll: (semester: string) =>
    apiClient.get<Availability[]>('/availabilities', { params: { semester } }).then(r => r.data),

  getByMember: (memberId: number, semester: string) =>
    apiClient.get<Availability[]>(`/members/${memberId}/availabilities`, { params: { semester } }).then(r => r.data),

  save: (memberId: number, data: AvailabilitySaveRequest) =>
    apiClient.put<Availability[]>(`/members/${memberId}/availabilities`, data).then(r => r.data),
}
