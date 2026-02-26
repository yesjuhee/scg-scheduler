import { apiClient } from './client'
import type { Member, MemberCreateRequest, MemberUpdateRequest } from '../types/member'

export const memberApi = {
  getAll: (activeOnly = true) =>
    apiClient.get<Member[]>('/members', { params: { activeOnly } }).then(r => r.data),

  create: (data: MemberCreateRequest) =>
    apiClient.post<Member>('/members', data).then(r => r.data),

  update: (id: string, data: MemberUpdateRequest) =>
    apiClient.put<Member>(`/members/${id}`, data).then(r => r.data),

  delete: (id: string) =>
    apiClient.delete(`/members/${id}`),

  confirmSchedule: (id: number) =>
    apiClient.patch<Member>(`/members/${id}/confirm-schedule`).then(r => r.data),

  unconfirmSchedule: (id: number) =>
    apiClient.patch<Member>(`/members/${id}/unconfirm-schedule`).then(r => r.data),
}
