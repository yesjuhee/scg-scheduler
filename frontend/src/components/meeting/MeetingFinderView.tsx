import { useCallback, useRef, useState } from 'react'
import { useMembers } from '../../hooks/useMember'
import type { DayOfWeek } from '../../types/availability'
import type { Member } from '../../types/member'
import { MeetingHeatmap } from './MeetingHeatmap'
import { MeetingSlotDetail } from './MeetingSlotDetail'

export const DAYS: { key: DayOfWeek; label: string }[] = [
  { key: 'MON', label: '월' },
  { key: 'TUE', label: '화' },
  { key: 'WED', label: '수' },
  { key: 'THU', label: '목' },
  { key: 'FRI', label: '금' },
]

export const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18] as const

export type SlotKey = `${DayOfWeek}-${number}`

export function makeSlotKey(day: DayOfWeek, hour: number): SlotKey {
  return `${day}-${hour}`
}

export function MeetingFinderView() {
  const { data: members = [] } = useMembers(true)
  const activeMembers = members.filter(m => m.isActive)

  // 회원별 가용 시간 (memberId → Set<SlotKey>)
  const [memberSlots, setMemberSlots] = useState<Map<number, Set<SlotKey>>>(new Map())
  // 현재 편집 중인 회원 (null이면 전체 보기 모드)
  const [editingMemberId, setEditingMemberId] = useState<number | null>(null)
  // 상세 보기용 선택된 셀
  const [selectedCell, setSelectedCell] = useState<{ day: DayOfWeek; hour: number } | null>(null)

  const editingMember = activeMembers.find(m => m.id === editingMemberId) ?? null
  const enteredCount = Array.from(memberSlots.values()).filter(s => s.size > 0).length

  // 드래그 상태: 드래그 중이면 painting (true=칠하기, false=지우기)
  const isDragging = useRef(false)
  const dragPainting = useRef(true)

  const setSlot = useCallback((day: DayOfWeek, hour: number, active: boolean) => {
    if (editingMemberId === null) return
    const key = makeSlotKey(day, hour)
    setMemberSlots(prev => {
      const next = new Map(prev)
      const slots = new Set(next.get(editingMemberId) ?? [])
      if (active) {
        slots.add(key)
      } else {
        slots.delete(key)
      }
      next.set(editingMemberId, slots)
      return next
    })
  }, [editingMemberId])

  const handleCellMouseDown = useCallback((day: DayOfWeek, hour: number) => {
    if (editingMemberId === null) {
      setSelectedCell(prev =>
        prev?.day === day && prev?.hour === hour ? null : { day, hour }
      )
      return
    }
    const key = makeSlotKey(day, hour)
    const currentSlots = memberSlots.get(editingMemberId)
    const wasActive = currentSlots?.has(key) ?? false
    isDragging.current = true
    dragPainting.current = !wasActive
    setSlot(day, hour, !wasActive)
  }, [editingMemberId, memberSlots, setSlot])

  const handleCellMouseEnter = useCallback((day: DayOfWeek, hour: number) => {
    if (!isDragging.current || editingMemberId === null) return
    setSlot(day, hour, dragPainting.current)
  }, [editingMemberId, setSlot])

  const handleMouseUp = useCallback(() => {
    isDragging.current = false
  }, [])

  const handleSelectMember = (member: Member) => {
    setEditingMemberId(member.id)
    setSelectedCell(null)
  }

  const handleShowOverview = () => {
    setEditingMemberId(null)
  }

  // 셀별 가용 회원 계산
  const getSlotMembers = (day: DayOfWeek, hour: number) => {
    const key = makeSlotKey(day, hour)
    const available: Member[] = []
    const unavailable: Member[] = []
    for (const member of activeMembers) {
      const slots = memberSlots.get(member.id)
      if (slots?.has(key)) {
        available.push(member)
      } else {
        unavailable.push(member)
      }
    }
    return { available, unavailable }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">공통시간 찾기</h1>

      <div className="flex gap-6">
        {/* 좌측: 회원 목록 패널 */}
        <div className="w-48 shrink-0">
          <div className="text-xs text-gray-500 mb-2">
            입력: {enteredCount}/{activeMembers.length}명
          </div>

          <button
            onClick={handleShowOverview}
            className={`w-full text-left px-3 py-2 text-sm rounded mb-1 transition-colors ${
              editingMemberId === null
                ? 'bg-blue-100 text-blue-800 font-medium'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            전체 보기
          </button>

          <div className="border-t border-gray-200 my-2" />

          <div className="space-y-0.5 max-h-[60vh] overflow-y-auto">
            {activeMembers.map(member => {
              const slotCount = memberSlots.get(member.id)?.size ?? 0
              const isEditing = editingMemberId === member.id
              return (
                <button
                  key={member.id}
                  onClick={() => handleSelectMember(member)}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded transition-colors flex items-center justify-between ${
                    isEditing
                      ? 'bg-green-100 text-green-800 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>{member.name}</span>
                  {slotCount > 0 && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isEditing ? 'bg-green-200 text-green-900' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {slotCount}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* 우측: 그리드 + 상세 */}
        <div className="flex-1 min-w-0">
          {editingMember && (
            <div className="mb-3 text-sm text-green-800 bg-green-50 border border-green-200 rounded px-3 py-2">
              <span className="font-medium">{editingMember.name}</span> 편집 중 — 셀을 클릭하거나 드래그하여 가용 시간을 토글하세요
            </div>
          )}

          <MeetingHeatmap
            memberSlots={memberSlots}
            editingMemberId={editingMemberId}
            activeMembers={activeMembers}
            selectedCell={selectedCell}
            onCellMouseDown={handleCellMouseDown}
            onCellMouseEnter={handleCellMouseEnter}
            onMouseUp={handleMouseUp}
          />

          {editingMemberId === null && selectedCell && (
            <MeetingSlotDetail
              day={selectedCell.day}
              hour={selectedCell.hour}
              {...getSlotMembers(selectedCell.day, selectedCell.hour)}
              totalMembers={activeMembers.length}
            />
          )}
        </div>
      </div>
    </div>
  )
}
