import { useConfirmMemberSchedule, useUnconfirmMemberSchedule } from '../../hooks/useMember'
import type { AssignmentResponse } from '../../types/assignment'
import type { Member } from '../../types/member'

interface MemberAssignmentSummaryProps {
  assignments: AssignmentResponse[]
  members: Member[]
  selectedMemberId: number | null
  onSelectMember: (id: number | null) => void
}

export function MemberAssignmentSummary({ assignments, members, selectedMemberId, onSelectMember }: MemberAssignmentSummaryProps) {
  const { mutate: confirmSchedule } = useConfirmMemberSchedule()
  const { mutate: unconfirmSchedule } = useUnconfirmMemberSchedule()

  const totalMap = assignments.reduce<Record<number, number>>((acc, a) => {
    acc[a.memberId] = (acc[a.memberId] ?? 0) + 1
    return acc
  }, {})

  const sorted = [...members].sort((a, b) => {
    if (a.isScheduleConfirmed !== b.isScheduleConfirmed) {
      return a.isScheduleConfirmed ? 1 : -1
    }
    return a.cohort !== b.cohort ? a.cohort - b.cohort : a.name.localeCompare(b.name)
  })

  const cardBg = (member: Member, total: number) => {
    if (member.isScheduleConfirmed) return 'bg-gray-100 text-gray-400'
    if (total === 0) return 'bg-gray-50 text-gray-400'
    if (total >= 3) return 'bg-blue-50 text-blue-700'
    return 'bg-white text-gray-700'
  }

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-700 mb-3">회원별 배정 현황</h2>
      <ul className="space-y-1">
        {sorted.map(member => {
          const total = totalMap[member.id] ?? 0
          return (
            <li
              key={member.id}
              onClick={() => onSelectMember(member.id === selectedMemberId ? null : member.id)}
              className={`${cardBg(member, total)} border rounded px-3 py-1.5 cursor-pointer transition-all ${
                member.id === selectedMemberId
                  ? 'border-blue-500 ring-2 ring-blue-500'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium truncate">
                  {member.name}
                  <span className="text-gray-400 font-normal ml-1">({member.cohort}기)</span>
                </span>
                <div className="flex items-center gap-1 ml-2 shrink-0">
                  <span className="text-xs">{total}타임</span>
                  {member.isScheduleConfirmed ? (
                    <button
                      onClick={(e) => { e.stopPropagation(); unconfirmSchedule(member.id) }}
                      className="text-xs px-1.5 py-0.5 rounded bg-gray-200 text-gray-500 hover:bg-gray-300 transition-colors"
                    >
                      취소
                    </button>
                  ) : (
                    <button
                      onClick={(e) => { e.stopPropagation(); confirmSchedule(member.id) }}
                      className="text-xs px-1.5 py-0.5 rounded bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                    >
                      확정
                    </button>
                  )}
                </div>
              </div>
              {member.isScheduleConfirmed && (
                <div className="text-xs text-gray-400 mt-0.5">✓ 배정 확정됨</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
