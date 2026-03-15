import { useState } from 'react'
import { AvailabilityEditor } from './components/availability/AvailabilityEditor'
import { AssignmentView } from './components/assignment/AssignmentView'
import { MeetingFinderView } from './components/meeting/MeetingFinderView'
import { MemberList } from './components/member/MemberList'

type Tab = 'members' | 'availability' | 'assignment' | 'meeting'

const TABS: { key: Tab; label: string }[] = [
  { key: 'members', label: '회원 관리' },
  { key: 'availability', label: '가용시간 관리' },
  { key: 'assignment', label: '시간표 편성' },
  { key: 'meeting', label: '공통시간' },
]

function App() {
  const [tab, setTab] = useState<Tab>('members')

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6">
        <div className="max-w-4xl mx-auto flex gap-0">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                tab === t.key
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="max-w-4xl mx-auto">
        {tab === 'members' && <MemberList />}
        {tab === 'availability' && <AvailabilityEditor />}
        {tab === 'assignment' && <AssignmentView />}
        {tab === 'meeting' && <MeetingFinderView />}
      </div>
    </div>
  )
}

export default App
