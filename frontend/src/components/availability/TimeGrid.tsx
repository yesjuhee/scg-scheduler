import { useEffect, useRef } from 'react'
import type { DayOfWeek, SlotRequest, TimeSlot } from '../../types/availability'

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

interface TimeGridProps {
  slots: SlotRequest[]
  onToggle: (dayOfWeek: DayOfWeek, timeSlot: TimeSlot) => void
  onDragSet?: (dayOfWeek: DayOfWeek, timeSlot: TimeSlot, action: 'add' | 'promote' | 'remove') => void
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

export function TimeGrid({ slots, onToggle, onDragSet }: TimeGridProps) {
  const slotMap = new Map(slots.map(s => [`${s.dayOfWeek}-${s.timeSlot}`, s]))
  const dragRef = useRef({
    active: false,
    wasDrag: false,
    action: 'add' as 'add' | 'promote' | 'remove',
    startDay: null as DayOfWeek | null,
    startSlot: null as TimeSlot | null,
    firstApplied: false,
  })

  useEffect(() => {
    const stop = () => { dragRef.current.active = false }
    window.addEventListener('mouseup', stop)
    return () => window.removeEventListener('mouseup', stop)
  }, [])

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
                <tr key="lunch-break">
                  <td className="px-2 py-1 text-xs text-gray-400 italic whitespace-nowrap">{row.label}</td>
                  {DAYS.map(day => (
                    <td key={day.key} className="p-1">
                      <div className="w-full h-6 rounded bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center">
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
                  const current = slotMap.get(key)
                  return (
                    <td key={key} className="p-1">
                      <button
                        onMouseDown={(e) => {
                          e.preventDefault()
                          dragRef.current.active = true
                          dragRef.current.wasDrag = false
                          dragRef.current.action = !current ? 'add' : current.isPreferred ? 'remove' : 'promote'
                          dragRef.current.startDay = day.key
                          dragRef.current.startSlot = slot.key
                          dragRef.current.firstApplied = false
                        }}
                        onMouseEnter={() => {
                          if (dragRef.current.active && onDragSet) {
                            dragRef.current.wasDrag = true
                            if (!dragRef.current.firstApplied && dragRef.current.startDay && dragRef.current.startSlot) {
                              dragRef.current.firstApplied = true
                              onDragSet(dragRef.current.startDay, dragRef.current.startSlot, dragRef.current.action)
                            }
                            onDragSet(day.key, slot.key, dragRef.current.action)
                          }
                        }}
                        onClick={() => {
                          if (dragRef.current.wasDrag) {
                            dragRef.current.wasDrag = false
                            return
                          }
                          onToggle(day.key, slot.key)
                        }}
                        className={`w-full h-10 rounded border text-xs font-medium transition-colors cursor-pointer ${getCellStyle(current)}`}
                      >
                        {getCellLabel(current)}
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
