import { useEffect, useState } from 'react'
import { useCreateMember, useUpdateMember } from '../../hooks/useMember'
import type { Member } from '../../types/member'

interface Props {
  onClose: () => void
  editing?: Member
}

export function MemberFormModal({ onClose, editing }: Props) {
  const [name, setName] = useState('')
  const [cohort, setCohort] = useState('')

  const createMember = useCreateMember()
  const updateMember = useUpdateMember()

  useEffect(() => {
    if (editing) {
      setName(editing.name)
      setCohort(String(editing.cohort))
    }
  }, [editing])

  const isPending = createMember.isPending || updateMember.isPending

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const data = { name, cohort: Number(cohort) }
    if (editing) {
      updateMember.mutate({ id: editing.id, data }, { onSuccess: onClose })
    } else {
      createMember.mutate(data, { onSuccess: onClose })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-80 shadow-xl">
        <h2 className="text-lg font-bold mb-4">{editing ? '회원 수정' : '회원 추가'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">기수</label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={cohort}
              onChange={e => setCohort(e.target.value)}
              min={1}
              required
            />
          </div>
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 rounded py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 bg-blue-600 text-white rounded py-2 text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              {isPending ? '저장 중...' : '저장'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
