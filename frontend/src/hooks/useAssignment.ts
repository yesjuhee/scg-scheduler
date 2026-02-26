import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { assignmentApi } from '../api/assignment'
import type { AssignmentCreateRequest } from '../types/assignment'

const QUERY_KEY = ['assignments']

export function useAssignments(semester: string) {
  return useQuery({
    queryKey: [...QUERY_KEY, { semester }],
    queryFn: () => assignmentApi.getAll(semester),
  })
}

export function useCreateAssignment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: AssignmentCreateRequest) => assignmentApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useDeleteAssignment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => assignmentApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useConfirmAssignment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => assignmentApi.confirm(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}
