import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { memberApi } from '../api/member'
import type { MemberCreateRequest, MemberUpdateRequest } from '../types/member'

const QUERY_KEY = ['members']

export function useMembers(activeOnly = true) {
  return useQuery({
    queryKey: [...QUERY_KEY, { activeOnly }],
    queryFn: () => memberApi.getAll(activeOnly),
  })
}

export function useCreateMember() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: MemberCreateRequest) => memberApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useUpdateMember() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: MemberUpdateRequest }) =>
      memberApi.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useDeleteMember() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => memberApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useConfirmMemberSchedule() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => memberApi.confirmSchedule(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useUnconfirmMemberSchedule() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => memberApi.unconfirmSchedule(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}
