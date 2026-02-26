import type { Availability, DayOfWeek, TimeSlot } from '../../types/availability'
import type { AssignmentResponse } from '../../types/assignment'

const DAYS: { key: DayOfWeek; label: string }[] = [
  { key: 'MON', label: '월' },
  { key: 'TUE', label: '화' },
  { key: 'WED', label: '수' },
  { key: 'THU', label: '목' },
  { key: 'FRI', label: '금' },
]

const SLOTS: { key: TimeSlot; label: string }[] = [
  { key: 'SLOT_1', label: '09:00~10:15' },
  { key: 'SLOT_2', label: '10:30~11:45' },
  { key: 'SLOT_3', label: '13:30~14:45' },
  { key: 'SLOT_4', label: '15:00~16:15' },
  { key: 'SLOT_5', label: '16:30~17:45' },
]

type ViewMode = 'availability' | 'preferred' | 'assignment'

interface AssignmentHeatmapProps {
  availabilities: Availability[]
  assignments: AssignmentResponse[]
  viewMode: ViewMode
  selectedSlot: { dayOfWeek: DayOfWeek; timeSlot: TimeSlot } | null
  onSelect: (dayOfWeek: DayOfWeek, timeSlot: TimeSlot) => void
}

function getCellColor(count: number, viewMode: ViewMode, isConfirmedAll: boolean): string {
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
  // assignment
  if (isConfirmedAll) return 'bg-green-500 border-green-600'
  if (count >= 3) return 'bg-green-300 border-green-400'
  if (count >= 2) return 'bg-green-200 border-green-300'
  return 'bg-green-100 border-green-200'
}

export function AssignmentHeatmap({
  availabilities,
  assignments,
  viewMode,
  selectedSlot,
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
          {SLOTS.map(slot => (
            <tr key={slot.key}>
              <td className="px-2 py-1 text-xs text-gray-500 whitespace-nowrap">{slot.label}</td>
              {DAYS.map(day => {
                const key = `${day.key}-${slot.key}`
                const isSelected =
                  selectedSlot?.dayOfWeek === day.key && selectedSlot?.timeSlot === slot.key

                let count = 0
                let isConfirmedAll = false

                if (viewMode === 'availability') {
                  count = availabilities.filter(
                    a => a.dayOfWeek === day.key && a.timeSlot === slot.key
                  ).length
                } else if (viewMode === 'preferred') {
                  count = availabilities.filter(
                    a => a.dayOfWeek === day.key && a.timeSlot === slot.key && a.isPreferred
                  ).length
                } else {
                  const slotAssignments = assignments.filter(
                    a => a.dayOfWeek === day.key && a.timeSlot === slot.key
                  )
                  count = slotAssignments.length
                  isConfirmedAll = count > 0 && slotAssignments.every(a => a.isConfirmed)
                }

                const colorClass = getCellColor(count, viewMode, isConfirmedAll)
                const selectedClass = isSelected ? 'ring-2 ring-offset-1 ring-blue-500' : ''

                return (
                  <td key={key} className="p-1">
                    <button
                      onClick={() => onSelect(day.key, slot.key)}
                      className={`w-full h-10 rounded border text-xs font-medium transition-colors cursor-pointer ${colorClass} ${selectedClass}`}
                    >
                      {count > 0 ? count : ''}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
