import { useState, useEffect } from 'react'
import UserLearningApp from './components/UserLearningApp'
import AuthPage from './components/AuthPage'
import './styles.css'

function App() {
    const [user, setUser] = useState(null)
    const [forceStudentView, setForceStudentView] = useState(false)

    useEffect(() => {
        const savedUser = localStorage.getItem('nihongo_user')
        if (savedUser) {
            setUser(JSON.parse(savedUser))
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('nihongo_user')
        setUser(null)
        setForceStudentView(false)
    }

    // If not logged in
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

    // Check Role and render redirect/choice panel for Admin (roleID !== 3)
    const isAdmin = Number(user.roleID || user.roleId) !== 3
    if (isAdmin && !forceStudentView) {
        return (
            <div className="user-app" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                <div className="card" style={{ width: '100%', maxWidth: '500px', padding: '40px', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: '20px', textAlign: 'center' }}>
                    <span style={{ fontSize: '50px' }}>🔑</span>
                    <h2 style={{ color: 'var(--color-text-title)', fontSize: '22px', fontWeight: '800', margin: '12px 0 6px 0' }}>
                        Xác Thực Quyền Hạn
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '24px' }}>
                        Chào <strong>{user.fullName}</strong>. Tài khoản của bạn được cấp quyền Quản trị viên (Role ID: {user.roleID}). Vui lòng chọn phân hệ làm việc phù hợp:
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <button 
                            className="btn btn-primary" 
                            style={{ justifyContent: 'center', padding: '12px', fontSize: '15px' }}
                            onClick={() => window.open('http://localhost:5173', '_blank')}
                        >
                            🛠️ Vào Trang Quản Trị Hệ Thống
                        </button>
                        
                        <button 
                            className="btn btn-secondary" 
                            style={{ justifyContent: 'center', padding: '12px', fontSize: '15px' }}
                            onClick={() => setForceStudentView(true)}
                        >
                            📚 Xem Giao Diện Học Viên
                        </button>

                        <button 
                            className="btn btn-accent" 
                            style={{ justifyContent: 'center', padding: '12px', fontSize: '15px', background: 'rgba(244,63,94,0.1)', color: 'var(--color-accent)', border: '1px solid rgba(244,63,94,0.2)' }}
                            onClick={handleLogout}
                        >
                            🚪 Đăng Xuất Tài Khoản
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    // Standard Student Portal view
    return (
        <div className="user-app">
            {/* Elegant Hero Welcome Panel */}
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

                {/* Profile session & Logout button */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,0.03)', padding: '12px 18px', borderRadius: '16px', border: '1px solid var(--color-border)' }}>
                    <span className="avatar-placeholder" style={{ width: '40px', height: '40px', fontSize: '18px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--color-primary-light)', fontWeight: '700', border: '1px solid var(--color-border)' }}>
                        {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                    </span>
                    <div style={{ textAlign: 'left' }}>
                        <strong style={{ color: 'var(--color-text-title)', fontSize: '14px', display: 'block' }}>{user.fullName}</strong>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '11px', display: 'block' }}>
                            {isAdmin ? 'Quản trị viên (Preview)' : 'Học viên trực tuyến'}
                        </span>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="btn btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px', marginLeft: '6px' }}
                    >
                        🚪 Đăng xuất
                    </button>
                </div>
            </header>

            {/* Main Application Container */}
            <main style={{ marginTop: '24px' }}>
                <UserLearningApp />
            </main>
        </div>
    )
}

export default App