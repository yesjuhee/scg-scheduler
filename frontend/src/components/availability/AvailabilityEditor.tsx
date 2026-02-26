import { useEffect, useState } from 'react'
import { useMemberAvailabilities, useSaveAvailabilities } from '../../hooks/useAvailability'
import { useMembers } from '../../hooks/useMember'
import type { DayOfWeek, SlotRequest, TimeSlot } from '../../types/availability'
import { TimeGrid } from './TimeGrid'

export function AvailabilityEditor() {
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null)
  const [semester, setSemester] = useState('2026-1')
  const [slots, setSlots] = useState<SlotRequest[]>([])

  const { data: members = [] } = useMembers(true)
  const { data: memberAvailabilities } = useMemberAvailabilities(selectedMemberId, semester)
  const saveAvailabilities = useSaveAvailabilities()

  useEffect(() => {
    if (memberAvailabilities) {
      setSlots(
        memberAvailabilities.map(a => ({
          dayOfWeek: a.dayOfWeek,
          timeSlot: a.timeSlot,
          isPreferred: a.isPreferred,
        }))
      )
    } else {
      setSlots([])
    }
  }, [memberAvailabilities])

  const handleDragSet = (dayOfWeek: DayOfWeek, timeSlot: TimeSlot, action: 'add' | 'promote' | 'remove') => {
    setSlots(prev => {
      const idx = prev.findIndex(s => s.dayOfWeek === dayOfWeek && s.timeSlot === timeSlot)
      if (action === 'add' && idx === -1) {
        return [...prev, { dayOfWeek, timeSlot, isPreferred: false }]
      }
      if (action === 'promote' && idx !== -1 && !prev[idx].isPreferred) {
        return prev.map((s, i) => (i === idx ? { ...s, isPreferred: true } : s))
      }
      if (action === 'remove' && idx !== -1) {
        return prev.filter((_, i) => i !== idx)
      }
      return prev
    })
  }

  const handleToggle = (dayOfWeek: DayOfWeek, timeSlot: TimeSlot) => {
    setSlots(prev => {
      const idx = prev.findIndex(s => s.dayOfWeek === dayOfWeek && s.timeSlot === timeSlot)
      if (idx === -1) {
        return [...prev, { dayOfWeek, timeSlot, isPreferred: false }]
      }
      if (!prev[idx].isPreferred) {
        return prev.map((s, i) => (i === idx ? { ...s, isPreferred: true } : s))
      }
      return prev.filter((_, i) => i !== idx)
    })
  }

  const handleSave = () => {
    if (selectedMemberId === null) return
    saveAvailabilities.mutate(
      { memberId: selectedMemberId, data: { semester, slots } },
      { onSuccess: () => alert('저장되었습니다.') }
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">가용시간 관리</h1>

      <div className="flex items-center gap-4 mb-6">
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
        <div>
          <label className="text-sm text-gray-600 mr-2">회원</label>
          <select
            value={selectedMemberId ?? ''}
            onChange={e => setSelectedMemberId(e.target.value ? Number(e.target.value) : null)}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
          >
            <option value="">선택하세요</option>
            {members.map(m => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.cohort}기)
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedMemberId !== null ? (
        <>
          <div className="mb-3 flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span className="inline-block w-4 h-4 rounded border border-gray-200 bg-white" />
              없음
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-4 h-4 rounded border border-blue-300 bg-blue-100" />
              가용
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-4 h-4 rounded border border-yellow-400 bg-yellow-100" />
              선호
            </span>
          </div>

          <TimeGrid slots={slots} onToggle={handleToggle} onDragSet={handleDragSet} />

          <div className="mt-4">
            <button
              onClick={handleSave}
              disabled={saveAvailabilities.isPending}
              className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              {saveAvailabilities.isPending ? '저장 중...' : '저장'}
            </button>
          </div>
        </>
      ) : (
        <p className="text-gray-400 text-sm">회원을 선택하세요.</p>
      )}
    </div>
  )
}
