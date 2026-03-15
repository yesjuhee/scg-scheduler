import type { DayOfWeek } from '../../types/availability'
import type { Member } from '../../types/member'
import { DAYS, HOURS, makeSlotKey, type SlotKey } from './MeetingFinderView'

interface MeetingHeatmapProps {
  memberSlots: Map<number, Set<SlotKey>>
  editingMemberId: number | null
  activeMembers: Member[]
  selectedCell: { day: DayOfWeek; hour: number } | null
  onCellMouseDown: (day: DayOfWeek, hour: number) => void
  onCellMouseEnter: (day: DayOfWeek, hour: number) => void
  onMouseUp: () => void
}

function getCoverageColor(count: number, total: number): string {
  if (total === 0 || count === 0) return 'bg-white border-gray-200'
  const ratio = count / total
  if (ratio >= 1) return 'bg-green-400 border-green-500'
  if (ratio >= 0.75) return 'bg-green-300 border-green-400'
  if (ratio >= 0.5) return 'bg-yellow-200 border-yellow-300'
  return 'bg-orange-200 border-orange-300'
}

function formatHour(hour: number): string {
  return `${hour.toString().padStart(2, '0')}:00`
}

export function MeetingHeatmap({
  memberSlots,
  editingMemberId,
  activeMembers,
  selectedCell,
  onCellMouseDown,
  onCellMouseEnter,
  onMouseUp,
}: MeetingHeatmapProps) {
  const isEditMode = editingMemberId !== null
  const editingSlots = isEditMode ? (memberSlots.get(editingMemberId) ?? new Set()) : new Set<SlotKey>()

  return (
    <div
      className="overflow-x-auto select-none"
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      <table className="border-collapse text-sm">
        <thead>
          <tr>
            <th className="w-20 px-2 py-2" />
            {DAYS.map(day => (
              <th key={day.key} className="w-24 px-2 py-2 text-center font-medium text-gray-600">
                {day.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {HOURS.map(hour => (
            <tr key={hour}>
              <td className="px-2 py-0.5 text-xs text-gray-500 whitespace-nowrap text-right">
                {formatHour(hour)}
              </td>
              {DAYS.map(day => {
                const key = makeSlotKey(day.key, hour)
                const isSelected = selectedCell?.day === day.key && selectedCell?.hour === hour

                if (isEditMode) {
                  const isActive = editingSlots.has(key)
                  return (
                    <td key={key} className="p-0.5">
                      <div
                        onMouseDown={(e) => { e.preventDefault(); onCellMouseDown(day.key, hour) }}
                        onMouseEnter={() => onCellMouseEnter(day.key, hour)}
                        className={`w-full h-10 rounded border text-xs transition-all cursor-pointer ${
                          isActive
                            ? 'bg-green-400 border-green-500'
                            : 'bg-white border-gray-200 hover:bg-gray-50'
                        }`}
                      />
                    </td>
                  )
                }

                // 전체 보기 모드
                let count = 0
                for (const member of activeMembers) {
                  if (memberSlots.get(member.id)?.has(key)) count++
                }
                const totalWithData = Array.from(memberSlots.values()).filter(s => s.size > 0).length
                const colorClass = getCoverageColor(count, totalWithData)
                const selectedClass = isSelected ? 'ring-2 ring-offset-1 ring-blue-600' : ''

                return (
                  <td key={key} className="p-0.5">
                    <button
                      onClick={() => onCellMouseDown(day.key, hour)}
                      className={`w-full h-10 rounded border text-xs transition-all cursor-pointer flex items-center justify-center ${colorClass} ${selectedClass}`}
                    >
                      {count > 0 && <span className="font-medium">{count}</span>}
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
