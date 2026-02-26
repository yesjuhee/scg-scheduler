import { apiClient } from './client'
import type { AssignmentCreateRequest, AssignmentResponse } from '../types/assignment'

export const assignmentApi = {
  getAll: (semester: string) =>
    apiClient.get<AssignmentResponse[]>('/assignments', { params: { semester } }).then(r => r.data),

  create: (data: AssignmentCreateRequest) =>
    apiClient.post<AssignmentResponse>('/assignments', data).then(r => r.data),

  delete: (id: number) =>
    apiClient.delete(`/assignments/${id}`),

  confirm: (id: number) =>
    apiClient.put<AssignmentResponse>(`/assignments/${id}/confirm`).then(r => r.data),
}
