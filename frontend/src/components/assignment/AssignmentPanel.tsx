import type { Availability, DayOfWeek, TimeSlot } from '../../types/availability'
import type { AssignmentResponse } from '../../types/assignment'
import type { Member } from '../../types/member'
import { useConfirmAssignment, useCreateAssignment, useDeleteAssignment } from '../../hooks/useAssignment'

const DAY_LABELS: Record<DayOfWeek, string> = {
  MON: '월', TUE: '화', WED: '수', THU: '목', FRI: '금',
}

const SLOT_LABELS: Record<TimeSlot, string> = {
  SLOT_1: '09:00~10:15',
  SLOT_2: '10:30~11:45',
  SLOT_3: '13:30~14:45',
  SLOT_4: '15:00~16:15',
  SLOT_5: '16:30~17:45',
}

interface AssignmentPanelProps {
  dayOfWeek: DayOfWeek
  timeSlot: TimeSlot
  semester: string
  availabilities: Availability[]
  assignments: AssignmentResponse[]
  members: Member[]
}

export function AssignmentPanel({
  dayOfWeek,
  timeSlot,
  semester,
  availabilities,
  assignments,
  members,
}: AssignmentPanelProps) {
  const createAssignment = useCreateAssignment()
  const deleteAssignment = useDeleteAssignment()
  const confirmAssignment = useConfirmAssignment()

  const slotAvailabilities = availabilities.filter(
    a => a.dayOfWeek === dayOfWeek && a.timeSlot === timeSlot
  )
  const slotAssignments = assignments.filter(
    a => a.dayOfWeek === dayOfWeek && a.timeSlot === timeSlot
  )
  const assignedMemberIds = new Set(slotAssignments.map(a => a.memberId))

  const availableMembers = slotAvailabilities
    .map(a => {
      const member = members.find(m => m.id === a.memberId)
      return member ? { member, isPreferred: a.isPreferred } : null
    })
    .filter((x): x is { member: Member; isPreferred: boolean } => x !== null)
    .filter(({ member }) => !assignedMemberIds.has(member.id))
    .sort((a, b) => (b.isPreferred ? 1 : 0) - (a.isPreferred ? 1 : 0))

  const handleAssign = (memberId: number) => {
    createAssignment.mutate({ memberId, dayOfWeek, timeSlot, semester })
  }

  const handleDelete = (id: number) => {
    deleteAssignment.mutate(id)
  }

  const handleConfirm = (id: number) => {
    confirmAssignment.mutate(id)
  }

  return (
    <div className="mt-6 border border-gray-200 rounded-lg p-4 bg-white">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">
        {DAY_LABELS[dayOfWeek]}요일 {SLOT_LABELS[timeSlot]}
      </h2>

      <div className="mb-4">
        <p className="text-xs font-medium text-gray-500 mb-2">
          현재 배정 ({slotAssignments.length}명)
        </p>
        {slotAssignments.length === 0 ? (
          <p className="text-xs text-gray-400">배정된 회원이 없습니다.</p>
        ) : (
          <ul className="space-y-1">
            {slotAssignments.map(a => (
              <li key={a.id} className="flex items-center justify-between text-sm">
                <span className={a.isConfirmed ? 'font-medium text-green-700' : 'text-gray-700'}>
                  {a.memberName}
                  {a.isConfirmed && <span className="ml-1 text-xs text-green-600">✓ 확정</span>}
                </span>
                <div className="flex gap-2">
                  {!a.isConfirmed && (
                    <button
                      onClick={() => handleConfirm(a.id)}
                      disabled={confirmAssignment.isPending}
                      className="text-xs text-blue-600 hover:text-blue-800 disabled:opacity-50"
                    >
                      확정
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(a.id)}
                    disabled={deleteAssignment.isPending}
                    className="text-xs text-red-500 hover:text-red-700 disabled:opacity-50"
                  >
                    취소
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <p className="text-xs font-medium text-gray-500 mb-2">
          배정 가능 ({availableMembers.length}명)
        </p>
        {availableMembers.length === 0 ? (
          <p className="text-xs text-gray-400">배정 가능한 회원이 없습니다.</p>
        ) : (
          <ul className="space-y-1">
            {availableMembers.map(({ member, isPreferred }) => (
              <li key={member.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">
                  {member.name}
                  {isPreferred && <span className="ml-1 text-yellow-500">⭐</span>}
                  <span className="ml-1 text-xs text-gray-400">({member.cohort}기)</span>
                </span>
                <button
                  onClick={() => handleAssign(member.id)}
                  disabled={createAssignment.isPending}
                  className="text-xs text-blue-600 hover:text-blue-800 disabled:opacity-50"
                >
                  배정
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
