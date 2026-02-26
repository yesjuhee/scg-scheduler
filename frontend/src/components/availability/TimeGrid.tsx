import type { DayOfWeek, SlotRequest, TimeSlot } from '../../types/availability'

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

interface TimeGridProps {
  slots: SlotRequest[]
  onToggle: (dayOfWeek: DayOfWeek, timeSlot: TimeSlot) => void
}

function getCellStyle(slot: SlotRequest | undefined) {
  if (!slot) return 'bg-white border-gray-200 hover:bg-gray-50'
  if (slot.isPreferred) return 'bg-yellow-100 border-yellow-400 hover:bg-yellow-200'
  return 'bg-blue-100 border-blue-300 hover:bg-blue-200'
}

function getCellLabel(slot: SlotRequest | undefined) {
  if (!slot) return ''
  if (slot.isPreferred) return '선호'
  return '가용'
}

export function TimeGrid({ slots, onToggle }: TimeGridProps) {
  const slotMap = new Map(slots.map(s => [`${s.dayOfWeek}-${s.timeSlot}`, s]))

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
                const current = slotMap.get(key)
                return (
                  <td key={key} className="p-1">
                    <button
                      onClick={() => onToggle(day.key, slot.key)}
                      className={`w-full h-10 rounded border text-xs font-medium transition-colors cursor-pointer ${getCellStyle(current)}`}
                    >
                      {getCellLabel(current)}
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
