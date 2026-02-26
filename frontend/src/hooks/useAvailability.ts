import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { availabilityApi } from '../api/availability'
import type { AvailabilitySaveRequest } from '../types/availability'

const QUERY_KEY = ['availabilities']

export function useAvailabilities(semester: string) {
  return useQuery({
    queryKey: [...QUERY_KEY, { semester }],
    queryFn: () => availabilityApi.getAll(semester),
  })
}

export function useMemberAvailabilities(memberId: number | null, semester: string) {
  return useQuery({
    queryKey: [...QUERY_KEY, memberId, { semester }],
    queryFn: () => availabilityApi.getByMember(memberId!, semester),
    enabled: memberId !== null,
  })
}

export function useSaveAvailabilities() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ memberId, data }: { memberId: number; data: AvailabilitySaveRequest }) =>
      availabilityApi.save(memberId, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}
