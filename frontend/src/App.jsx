import { useState, useEffect } from 'react'
import UserLearningApp from './components/UserLearningApp'
import AuthPage from './components/AuthPage'
import BookManager from './components/admin/BookManager'
import DashboardView from './components/admin/DashboardView'
import ExamManager from './components/admin/ExamManager'
import GrammarManager from './components/admin/GrammarManager'
import JlptManager from './components/admin/JlptManager'
import KanjiManager from './components/admin/KanjiManager'
import ListeningManager from './components/admin/ListeningManager'
import ReadingManager from './components/admin/ReadingManager'
import TopicManager from './components/admin/TopicManager'
import UserManager from './components/admin/UserManager'
import VocabularyManager from './components/admin/VocabularyManager'
import './styles.css'
import './styles/admin.css'

const adminStats = [
    { title: 'Tổng người dùng', value: '1,248', description: 'Tài khoản đang hoạt động' },
    { title: 'Từ vựng', value: '3,520', description: 'Kho dữ liệu hiện có' },
    { title: 'Ngữ pháp', value: '412', description: 'Mẫu câu đã chuẩn bị' },
    { title: 'JLPT', value: '5', description: 'Mức độ học tập' },
]

const adminModules = [
    { key: 'dashboard', title: 'Thống kê', component: () => <DashboardView stats={adminStats} /> },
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

function StudentPortal({ user, onLogout, isAdmin, onBackToAdmin }) {
    return (
        <div className="user-app">
            <header className="hero-section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <p style={{ textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-primary-light)', margin: '0 0 6px 0', fontSize: '12px', fontWeight: '800' }}>
                        NihongoBoost Ecosystem
                    </p>
                    <h1 style={{ margin: '0 0 8px 0', fontSize: '32px', fontWeight: '900', color: 'var(--color-text-title)', letterSpacing: '-0.5px' }}>
                        日本語を勉強しましょう！
                    </h1>
                    <p style={{ margin: 0, color: 'var(--color-text-body)', fontSize: '15px', maxWidth: '600px' }}>
                        Hãy cùng nâng cao phản xạ Đọc, Nghe, Từ vựng, Hán tự và Luyện đề thi thử chuẩn hóa mỗi ngày.
                    </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,0.03)', padding: '12px 18px', borderRadius: '16px', border: '1px solid var(--color-border)' }}>
                    <span className="avatar-placeholder" style={{ width: '40px', height: '40px', fontSize: '18px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--color-primary-light)', fontWeight: '700', border: '1px solid var(--color-border)' }}>
                        {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                    </span>
                    <div style={{ textAlign: 'left' }}>
                        <strong style={{ color: 'var(--color-text-title)', fontSize: '14px', display: 'block' }}>{user.fullName}</strong>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '11px', display: 'block' }}>
                            {isAdmin ? 'Quản trị viên (đang xem giao diện học viên)' : 'Học viên trực tuyến'}
                        </span>
                    </div>
                    {isAdmin && (
                        <button
                            onClick={onBackToAdmin}
                            className="btn btn-primary"
                            style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px' }}
                        >
                            🛠️ Về trang quản trị
                        </button>
                    )}
                    <button
                        onClick={onLogout}
                        className="btn btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px', marginLeft: '6px' }}
                    >
                        🚪 Đăng xuất
                    </button>
                </div>
            </header>

            <main style={{ marginTop: '24px' }}>
                <UserLearningApp />
            </main>
        </div>
    )
}

function App() {
    const [user, setUser] = useState(null)
    const [view, setView] = useState('admin')
    const [activeModule, setActiveModule] = useState('dashboard')

    useEffect(() => {
        const savedUser = localStorage.getItem('nihongo_user')
        if (savedUser) {
            setUser(JSON.parse(savedUser))
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('nihongo_user')
        setUser(null)
        setView('admin')
    }

    if (!user) {
        return (
            <div className="user-app">
                <header className="hero-section" style={{ textAlign: 'center' }}>
                    <p style={{ textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-primary-light)', margin: '0 0 6px 0', fontSize: '12px', fontWeight: '800' }}>
                        NihongoBoost Ecosystem
                    </p>
                    <h1 style={{ margin: '0 0 8px 0', fontSize: '30px', fontWeight: '900', color: 'var(--color-text-title)' }}>
                        Cổng Học Tiếng Nhật Trực Tuyến
                    </h1>
                </header>
                <AuthPage onLoginSuccess={(u) => setUser(u)} />
            </div>
        )
    }

    const isAdmin = Number(user.roleID || user.roleId) !== 3

    // Học viên: chỉ có duy nhất luồng học, không có lựa chọn nào khác
    if (!isAdmin) {
        return <StudentPortal user={user} onLogout={handleLogout} isAdmin={false} />
    }

    // Admin / Teacher đang xem thử giao diện học viên
    if (view === 'student') {
        return (
            <StudentPortal
                user={user}
                onLogout={handleLogout}
                isAdmin={true}
                onBackToAdmin={() => setView('admin')}
            />
        )
    }

    // Admin: toàn quyền mọi module. Teacher: quản lý nội dung học, không được vào mục User.
    const isFullAdmin = Number(user.roleID) === 1
    const visibleModules = isFullAdmin ? adminModules : adminModules.filter((item) => item.key !== 'users')
    const currentModule = visibleModules.find((item) => item.key === activeModule) ? activeModule : 'dashboard'

    return (
        <div className="admin-shell">
            <aside className="sidebar">
                <div>
                    <p className="eyebrow">NihongoBoost Admin</p>
                    <h1>{isFullAdmin ? 'Quản trị hệ thống' : 'Quản lý nội dung học'}</h1>
                </div>
                <nav className="sidebar-nav">
                    {visibleModules.map((item) => (
                        <button
                            key={item.key}
                            type="button"
                            className={currentModule === item.key ? 'nav-btn active' : 'nav-btn'}
                            onClick={() => setActiveModule(item.key)}
                        >
                            {item.title}
                        </button>
                    ))}
                </nav>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button type="button" className="nav-btn" onClick={() => setView('student')}>
                        📚 Xem Giao Diện Học Viên
                    </button>
                    <button type="button" className="nav-btn" onClick={handleLogout}>
                        🚪 Đăng xuất ({user.fullName})
                    </button>
                </div>
            </aside>

            <main className="content-area">
                <header className="dashboard-header">
                    <div>
                        <p className="eyebrow">{isFullAdmin ? 'Trang quản trị' : 'Trang giáo viên'}</p>
                        <h2>{visibleModules.find((item) => item.key === currentModule)?.title}</h2>
                        <p className="subtitle">Bảng điều khiển backend cho hệ thống học tiếng Nhật.</p>
                    </div>
                </header>

                {(() => {
                    const ActiveComponent = visibleModules.find((item) => item.key === currentModule)?.component
                    return ActiveComponent ? <ActiveComponent /> : null
                })()}
            </main>
        </div>
    )
}

export default App
