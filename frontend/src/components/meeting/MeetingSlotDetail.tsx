import type { DayOfWeek } from '../../types/availability'
import type { Member } from '../../types/member'

const DAY_LABELS: Record<DayOfWeek, string> = {
  MON: '월', TUE: '화', WED: '수', THU: '목', FRI: '금',
}

interface MeetingSlotDetailProps {
  day: DayOfWeek
  hour: number
  available: Member[]
  unavailable: Member[]
  totalMembers: number
}

export function MeetingSlotDetail({ day, hour, available, unavailable, totalMembers }: MeetingSlotDetailProps) {
  const ratio = totalMembers > 0 ? Math.round((available.length / totalMembers) * 100) : 0
  const badgeColor = ratio >= 100 ? 'bg-green-100 text-green-800'
    : ratio >= 75 ? 'bg-green-50 text-green-700'
    : ratio >= 50 ? 'bg-yellow-100 text-yellow-800'
    : 'bg-orange-100 text-orange-800'

  return (
    <div className="mt-4 border border-gray-200 rounded-lg bg-white p-4">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-sm font-bold text-gray-800">
          {DAY_LABELS[day]} {hour.toString().padStart(2, '0')}:00~{(hour + 1).toString().padStart(2, '0')}:00
        </h3>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeColor}`}>
          {available.length}/{totalMembers}명 ({ratio}%)
        </span>
      </div>

      {available.length > 0 && (
        <div className="mb-2">
          <div className="text-xs font-medium text-green-800 mb-1">가능 ({available.length}명)</div>
          <div className="flex flex-wrap gap-1">
            {available.map(m => (
              <span key={m.id} className="px-2 py-0.5 text-xs rounded bg-green-100 text-green-800">
                {m.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {unavailable.length > 0 && (
        <div>
          <div className="text-xs font-medium text-red-800 mb-1">불가 ({unavailable.length}명)</div>
          <div className="flex flex-wrap gap-1">
            {unavailable.map(m => (
              <span key={m.id} className="px-2 py-0.5 text-xs rounded bg-red-100 text-red-800">
                {m.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
