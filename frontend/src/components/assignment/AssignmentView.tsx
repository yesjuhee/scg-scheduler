import { useState } from 'react'
import { useAvailabilities } from '../../hooks/useAvailability'
import { useAssignments } from '../../hooks/useAssignment'
import { useMembers } from '../../hooks/useMember'
import type { DayOfWeek, TimeSlot } from '../../types/availability'
import { AssignmentHeatmap } from './AssignmentHeatmap'
import { AssignmentPanel } from './AssignmentPanel'
import { MemberAssignmentSummary } from './MemberAssignmentSummary'

type ViewMode = 'availability' | 'preferred' | 'assignment'

const VIEW_MODES: { key: ViewMode; label: string }[] = [
  { key: 'availability', label: '가용' },
  { key: 'preferred', label: '선호' },
  { key: 'assignment', label: '배정' },
]

export function AssignmentView() {
  const [semester, setSemester] = useState('2026-1')
  const [viewMode, setViewMode] = useState<ViewMode>('availability')
  const [selectedSlot, setSelectedSlot] = useState<{ dayOfWeek: DayOfWeek; timeSlot: TimeSlot } | null>(null)
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null)

  const { data: availabilities = [] } = useAvailabilities(semester)
  const { data: assignments = [] } = useAssignments(semester)
  const { data: members = [] } = useMembers(true)

  const confirmedMemberIds = new Set(members.filter(m => m.isScheduleConfirmed).map(m => m.id))
  const filteredAvailabilities = availabilities.filter(a => !confirmedMemberIds.has(a.memberId))

  const handleSelect = (dayOfWeek: DayOfWeek, timeSlot: TimeSlot) => {
    setSelectedSlot(prev =>
      prev?.dayOfWeek === dayOfWeek && prev?.timeSlot === timeSlot ? null : { dayOfWeek, timeSlot }
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">시간표 편성</h1>

      <div className="flex items-center gap-4 mb-4">
        <div>
          <label className="text-sm text-gray-600 mr-2">학기</label>
          <input
            type="text"
            value={semester}
            onChange={e => setSemester(e.target.value)}
            placeholder="예: 2026-1"
            className="border border-gray-300 rounded px-2 py-1 text-sm w-24"
          />
        </div>

        <div className="flex rounded border border-gray-200 overflow-hidden">
          {VIEW_MODES.map(mode => (
            <button
              key={mode.key}
              onClick={() => setViewMode(mode.key)}
              className={`px-3 py-1 text-sm transition-colors ${
                viewMode === mode.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-6 items-start">
        <div className="flex-1 min-w-0">
          <AssignmentHeatmap
            availabilities={filteredAvailabilities}
            assignments={assignments}
            viewMode={viewMode}
            selectedSlot={selectedSlot}
            selectedMemberId={selectedMemberId}
            onSelect={handleSelect}
          />

          {selectedSlot && (
            <AssignmentPanel
              dayOfWeek={selectedSlot.dayOfWeek}
              timeSlot={selectedSlot.timeSlot}
              semester={semester}
              availabilities={filteredAvailabilities}
              assignments={assignments}
              members={members}
            />
          )}
        </div>

        <div className="w-52 shrink-0">
          <MemberAssignmentSummary
            assignments={assignments}
            members={members}
            selectedMemberId={selectedMemberId}
            onSelectMember={setSelectedMemberId}
          />
        </div>
      </div>
    </div>
  )
}
