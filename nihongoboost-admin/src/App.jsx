import { useState, useEffect } from 'react'
import './App.css'
import AuthPage from './components/AuthPage'
import DashboardView from './components/DashboardView'
import VocabularyManager from './components/VocabularyManager'
import GrammarManager from './components/GrammarManager'
import KanjiManager from './components/KanjiManager'
import JlptManager from './components/JlptManager'
import AdminSwitch from './components/AdminSwitch'
import AdminUserPreview from './components/AdminUserPreview'
import UserManager from './components/UserManager'
import ReadingManager from './components/ReadingManager'
import ListeningManager from './components/ListeningManager'
import ExamManager from './components/ExamManager'
import TopicManager from './components/TopicManager'
import BookManager from './components/BookManager'
const stats = [
  { title: 'Tổng người dùng', value: '1,248', description: 'Tài khoản đang hoạt động' },
  { title: 'Từ vựng', value: '3,520', description: 'Kho dữ liệu hiện có' },
  { title: 'Ngữ pháp', value: '412', description: 'Mẫu câu đã chuẩn bị' },
  { title: 'JLPT', value: '5', description: 'Mức độ học tập' },
]

const modules = [
  { key: 'dashboard', title: 'Thống kê', component: () => <DashboardView stats={stats} /> },
  { key: 'vocabulary', title: 'Từ vựng', component: VocabularyManager },
  { key: 'topics', title: 'Chủ đề từ vựng', component: TopicManager },
  { key: 'grammar', title: 'Ngữ pháp', component: GrammarManager },
  { key: 'kanji', title: 'Kanji', component: KanjiManager },
  { key: 'jlpt', title: 'JLPT', component: JlptManager },
  { key: 'reading', title: 'Đọc hiểu', component: ReadingManager },
  { key: 'listening', title: 'Nghe hiểu', component: ListeningManager },
  { key: 'exams', title: 'Đề thi thử', component: ExamManager },
  { key: 'users', title: 'User', component: UserManager },
  { key: 'books', title: 'Thư viện sách', component: BookManager },
]

const STORAGE_KEY = 'nihongo_admin_user'

function App() {
  const [activeModule, setActiveModule] = useState('dashboard')
  const [viewMode, setViewMode] = useState('admin')
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setUser(JSON.parse(saved))
    }
  }, [])

  const handleLoginSuccess = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setUser(data)
  }

  const validateAdminRole = (data) => {
    if (Number(data.roleID) !== 1 && Number(data.roleID) !== 2) {
      return 'Tài khoản của bạn không có quyền truy cập trang quản trị.'
    }
    return null
  }

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  if (!user) {
    return (
      <div className="dashboard" style={{ display: 'block' }}>
        <AuthPage onLoginSuccess={handleLoginSuccess} validate={validateAdminRole} />
      </div>
    )
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">NihongoBoost Admin</p>
          <h1>Quản trị hệ thống</h1>
        </div>
        <AdminSwitch mode={viewMode} onChange={setViewMode} />
        <nav className="sidebar-nav">
          {modules.map((item) => (
            <button
              key={item.key}
              type="button"
              className={activeModule === item.key ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActiveModule(item.key)}
            >
              {item.title}
            </button>
          ))}
        </nav>
        <button type="button" className="nav-btn" onClick={handleLogout} style={{ marginTop: 'auto' }}>
          🚪 Đăng xuất ({user.fullName})
        </button>
      </aside>

      <main className="content-area">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Trang quản trị</p>
            <h2>{modules.find((item) => item.key === activeModule)?.title}</h2>
            <p className="subtitle">Bảng điều khiển backend cho hệ thống học tiếng Nhật.</p>
          </div>
        </header>

        {viewMode === 'user' ? <AdminUserPreview /> : (() => {
          const ActiveComponent = modules.find((item) => item.key === activeModule)?.component
          return ActiveComponent ? <ActiveComponent /> : null
        })()}
      </main>
    </div>
  )
}

export default App
