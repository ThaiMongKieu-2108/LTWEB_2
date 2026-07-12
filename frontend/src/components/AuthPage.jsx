import { useState } from 'react'

function AuthPage({ onLoginSuccess }) {
    const [isLoginMode, setIsLoginMode] = useState(true)
    const [message, setMessage] = useState({ text: '', type: '' })
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage({ text: '', type: '' })
        setLoading(true)

        const endpoint = isLoginMode ? '/login' : '/register'
        const payload = isLoginMode
            ? { email: formData.email, password: formData.password }
            : { fullName: formData.fullName, email: formData.email, password: formData.password }

        try {
            const response = await fetch(`http://localhost:8080/api/auth${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            const data = await response.json()

            if (response.ok) {
                if (isLoginMode) {
                    localStorage.setItem('nihongo_user', JSON.stringify(data))
                    onLoginSuccess(data)
                } else {
                    setMessage({ text: 'Đăng ký thành công! Hãy đăng nhập để bắt đầu học.', type: 'success' })
                    setIsLoginMode(true)
                    setFormData({ fullName: '', email: '', password: '' })
                }
            } else {
                setMessage({ text: data.message || 'Thao tác thất bại!', type: 'error' })
            }
        } catch (error) {
            setMessage({ text: 'Không thể kết nối đến máy chủ backend!', type: 'error' })
        }
        setLoading(false)
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', fontFamily: 'var(--font-primary), sans-serif' }}>
            <div className="card" style={{ width: '100%', maxWidth: '420px', padding: '40px', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: '20px', boxShadow: 'var(--shadow-lg)' }}>
                
                <h2 style={{ textAlign: 'center', marginBottom: '8px', color: 'var(--color-text-title)', fontWeight: '800', fontSize: '24px' }}>
                    {isLoginMode ? 'NihongoBoost Hub' : 'Đăng Ký Thành Viên'}
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '24px' }}>
                    {isLoginMode ? 'Đăng nhập để tiếp tục lộ trình chinh phục JLPT' : 'Đăng ký tài khoản học tập tiếng Nhật miễn phí'}
                </p>

                {message.text && (
                    <div style={{
                        padding: '12px 16px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px', textAlign: 'center',
                        background: message.type === 'success' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(244, 63, 94, 0.08)',
                        color: message.type === 'success' ? 'var(--color-success)' : 'var(--color-accent)',
                        border: `1px solid ${message.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)'}`
                    }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {!isLoginMode && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-light)' }}>Họ và tên</label>
                            <input 
                                name="fullName" 
                                placeholder="Ví dụ: Nguyễn Văn A" 
                                value={formData.fullName} 
                                onChange={handleChange} 
                                required 
                                className="search-input"
                                style={{ width: '100%', paddingLeft: '14px' }}
                            />
                        </div>
                    )}

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-light)' }}>Email đăng nhập</label>
                        <input 
                            name="email" 
                            type="email" 
                            placeholder="email@example.com" 
                            value={formData.email} 
                            onChange={handleChange} 
                            required 
                            className="search-input"
                            style={{ width: '100%', paddingLeft: '14px' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-light)' }}>Mật khẩu bảo mật</label>
                        <input 
                            name="password" 
                            type="password" 
                            placeholder="••••••••" 
                            value={formData.password} 
                            onChange={handleChange} 
                            required 
                            className="search-input"
                            style={{ width: '100%', paddingLeft: '14px' }}
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn btn-primary" 
                        disabled={loading}
                        style={{ padding: '12px', justifyContent: 'center', marginTop: '10px', fontSize: '15px' }}
                    >
                        {loading ? 'Đang xác thực...' : isLoginMode ? '🚀 Đăng Nhập Ngay' : '👍 Đăng Ký Tài Khoản'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--color-text-muted)' }}>
                    {isLoginMode ? 'Bạn chưa có tài khoản? ' : 'Bạn đã có tài khoản? '}
                    <span 
                        onClick={() => { setIsLoginMode(!isLoginMode); setMessage({ text: '', type: '' }) }} 
                        style={{ color: 'var(--color-primary-light)', cursor: 'pointer', fontWeight: '600', textDecoration: 'underline' }}
                    >
                        {isLoginMode ? 'Đăng ký tại đây' : 'Đăng nhập ngay'}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default AuthPage
