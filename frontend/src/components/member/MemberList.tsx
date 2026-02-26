import { useState } from 'react'
import { useDeleteMember, useMembers } from '../../hooks/useMember'
import type { Member } from '../../types/member'
import { MemberFormModal } from './MemberFormModal'

export function MemberList() {
  const [showInactive, setShowInactive] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Member | undefined>()

  const { data: members = [], isLoading } = useMembers(!showInactive)
  const deleteMember = useDeleteMember()

  const openCreate = () => {
    setEditing(undefined)
    setModalOpen(true)
  }

  const openEdit = (member: Member) => {
    setEditing(member)
    setModalOpen(true)
  }

  const handleDelete = (member: Member) => {
    if (confirm(`${member.name} 회원을 비활성화하시겠습니까?`)) {
      deleteMember.mutate(member.id)
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">회원 관리</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowInactive(v => !v)}
            className={`px-3 py-1.5 rounded text-sm border transition-colors ${showInactive ? 'bg-gray-700 text-white border-gray-700' : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'}`}
          >
            {showInactive ? '전체 보기 중' : '활성만 보기'}
          </button>
          <button
            onClick={openCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
          >
            + 회원 추가
          </button>
        </div>
      </div>

      {isLoading ? (
        <p className="text-gray-500">불러오는 중...</p>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left px-4 py-2 font-medium text-gray-600">이름</th>
              <th className="text-left px-4 py-2 font-medium text-gray-600">기수</th>
              <th className="text-left px-4 py-2 font-medium text-gray-600">상태</th>
              <th className="text-left px-4 py-2 font-medium text-gray-600">가입일</th>
              <th className="px-4 py-2" />
            </tr>
          </thead>
          <tbody>
            {members.map(member => (
              <tr key={member.id} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{member.name}</td>
                <td className="px-4 py-2">{member.cohort}기</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${member.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
                  >
                    {member.isActive ? '활성' : '비활성'}
                  </span>
                </td>
                <td className="px-4 py-2 text-gray-500">
                  {new Date(member.createdAt).toLocaleDateString('ko-KR')}
                </td>
                <td className="px-4 py-2 flex gap-2 justify-end">
                  <button
                    onClick={() => openEdit(member)}
                    className="text-xs px-2 py-1 rounded border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    수정
                  </button>
                  {member.isActive && (
                    <button
                      onClick={() => handleDelete(member)}
                      className="text-xs px-2 py-1 rounded border border-red-200 text-red-500 hover:bg-red-50 transition-colors"
                    >
                      비활성화
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                  회원이 없습니다
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {modalOpen && (
        <MemberFormModal
          onClose={() => setModalOpen(false)}
          editing={editing}
        />
      )}
    </div>
  )
}
