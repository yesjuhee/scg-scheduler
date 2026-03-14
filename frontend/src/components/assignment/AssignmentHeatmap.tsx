import type { Availability, DayOfWeek, TimeSlot } from '../../types/availability'
import type { AssignmentResponse } from '../../types/assignment'

const DAYS: { key: DayOfWeek; label: string }[] = [
  { key: 'MON', label: '월' },
  { key: 'TUE', label: '화' },
  { key: 'WED', label: '수' },
  { key: 'THU', label: '목' },
  { key: 'FRI', label: '금' },
]

type GridRow =
  | { type: 'slot'; key: TimeSlot; label: string }
  | { type: 'break'; label: string }

const ROWS: GridRow[] = [
  { type: 'slot', key: 'SLOT_1', label: '09:00~10:15' },
  { type: 'slot', key: 'SLOT_2', label: '10:30~11:45' },
  { type: 'break', label: '12:00~13:15' },
  { type: 'slot', key: 'SLOT_3', label: '13:30~14:45' },
  { type: 'slot', key: 'SLOT_4', label: '15:00~16:15' },
  { type: 'slot', key: 'SLOT_5', label: '16:30~17:45' },
]

type ViewMode = 'availability' | 'preferred' | 'assignment'

interface AssignmentHeatmapProps {
  availabilities: Availability[]
  assignments: AssignmentResponse[]
  viewMode: ViewMode
  selectedSlot: { dayOfWeek: DayOfWeek; timeSlot: TimeSlot } | null
  selectedMemberId: number | null
  onSelect: (dayOfWeek: DayOfWeek, timeSlot: TimeSlot) => void
}

function getCellColor(count: number, viewMode: ViewMode): string {
  if (count === 0) return 'bg-white border-gray-200'
  if (viewMode === 'availability') {
    if (count >= 5) return 'bg-blue-400 border-blue-500'
    if (count >= 3) return 'bg-blue-300 border-blue-400'
    if (count >= 2) return 'bg-blue-200 border-blue-300'
    return 'bg-blue-100 border-blue-200'
  }
  if (viewMode === 'preferred') {
    if (count >= 5) return 'bg-yellow-400 border-yellow-500'
    if (count >= 3) return 'bg-yellow-300 border-yellow-400'
    if (count >= 2) return 'bg-yellow-200 border-yellow-300'
    return 'bg-yellow-100 border-yellow-200'
  }
  return 'bg-white border-gray-200'
}

function getMemberColor(memberId: number): { backgroundColor: string; color: string } {
  const hue = (memberId * 137.508) % 360
  return {
    backgroundColor: `hsl(${hue}, 65%, 88%)`,
    color: `hsl(${hue}, 60%, 30%)`,
  }
}

export function AssignmentHeatmap({
  availabilities,
  assignments,
  viewMode,
  selectedSlot,
  selectedMemberId,
  onSelect,
}: AssignmentHeatmapProps) {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse text-sm">
        <thead>
          <tr>
            <th className="w-28 px-2 py-2" />
            {DAYS.map(day => (
              <th key={day.key} className="w-20 px-2 py-2 text-center font-medium text-gray-600">
                {day.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(row => {
            if (row.type === 'break') {
              return (
                <tr key="break">
                  <td className="px-2 py-1 text-xs text-gray-400 whitespace-nowrap">{row.label}</td>
                  {DAYS.map(day => (
                    <td key={day.key} className="p-1">
                      <div className="w-full h-10 rounded border border-dashed border-gray-300 bg-gray-100 flex items-center justify-center">
                        <span className="text-xs text-gray-400">점심</span>
                      </div>
                    </td>
                  ))}
                </tr>
              )
            }

            const slot = row
            return (
              <tr key={slot.key}>
                <td className="px-2 py-1 text-xs text-gray-500 whitespace-nowrap">{slot.label}</td>
                {DAYS.map(day => {
                  const key = `${day.key}-${slot.key}`
                  const isSelected =
                    selectedSlot?.dayOfWeek === day.key && selectedSlot?.timeSlot === slot.key

                  if (viewMode === 'assignment') {
                    const assignedMembers = assignments.filter(
                      a => a.dayOfWeek === day.key && a.timeSlot === slot.key
                    )
                    return (
                      <td key={key} className="p-1 h-px">
                        <button
                          onClick={() => onSelect(day.key, slot.key)}
                          className={`w-full h-full min-h-10 rounded border border-gray-200 transition-colors cursor-pointer flex flex-col gap-0.5 p-1 ${isSelected ? 'ring-2 ring-offset-1 ring-blue-500' : 'hover:bg-gray-50'}`}
                        >
                          {assignedMembers.map(m => {
                            const colorStyle = getMemberColor(m.memberId)
                            const isHighlighted = selectedMemberId === m.memberId
                            const isDimmed = selectedMemberId !== null && !isHighlighted
                            return (
                              <span
                                key={m.id}
                                style={colorStyle}
                                className={`px-1 py-0.5 rounded text-xs font-medium truncate w-full text-center transition-opacity ${
                                  isHighlighted ? 'ring-2 ring-blue-500 ring-offset-1' : ''
                                } ${isDimmed ? 'opacity-30' : ''}`}
                              >
                                {m.memberName}
                              </span>
                            )
                          })}
                        </button>
                      </td>
                    )
                  }

                  let count = 0
                  if (viewMode === 'availability') {
                    count = availabilities.filter(
                      a => a.dayOfWeek === day.key && a.timeSlot === slot.key
                    ).length
                  } else {
                    count = availabilities.filter(
                      a => a.dayOfWeek === day.key && a.timeSlot === slot.key && a.isPreferred
                    ).length
                  }

                  const colorClass = getCellColor(count, viewMode)
                  const selectedClass = isSelected ? 'ring-2 ring-offset-1 ring-blue-500' : ''

                  const hasMember = selectedMemberId !== null && availabilities.some(
                    a => a.dayOfWeek === day.key && a.timeSlot === slot.key && a.memberId === selectedMemberId
                      && (viewMode === 'availability' || a.isPreferred)
                  )
                  const memberHighlight = selectedMemberId !== null
                    ? hasMember ? 'ring-2 ring-offset-1 ring-blue-400' : 'opacity-40'
                    : ''

                  return (
                    <td key={key} className="p-1">
                      <button
                        onClick={() => onSelect(day.key, slot.key)}
                        className={`w-full h-10 rounded border text-xs font-medium transition-all cursor-pointer ${colorClass} ${selectedClass} ${memberHighlight}`}
                      >
                        {count > 0 ? count : ''}
                      </button>
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
