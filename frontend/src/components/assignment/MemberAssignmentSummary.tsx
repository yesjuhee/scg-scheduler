import type { AssignmentResponse } from '../../types/assignment'
import type { Member } from '../../types/member'

interface MemberAssignmentSummaryProps {
  assignments: AssignmentResponse[]
  members: Member[]
}

export function MemberAssignmentSummary({ assignments, members }: MemberAssignmentSummaryProps) {
  const totalMap = assignments.reduce<Record<number, number>>((acc, a) => {
    acc[a.memberId] = (acc[a.memberId] ?? 0) + 1
    return acc
  }, {})

  const sorted = [...members].sort((a, b) =>
    a.cohort !== b.cohort ? a.cohort - b.cohort : a.name.localeCompare(b.name)
  )

  const cardBg = (total: number) => {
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
              className={`${cardBg(total)} border border-gray-200 rounded px-3 py-1.5 flex items-center justify-between`}
            >
              <span className="text-xs font-medium truncate">
                {member.name}
                <span className="text-gray-400 font-normal ml-1">({member.cohort}기)</span>
              </span>
              <span className="text-xs ml-2 shrink-0">{total}타임</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
