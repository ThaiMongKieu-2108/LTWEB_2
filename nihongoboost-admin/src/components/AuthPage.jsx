import { useState } from 'react'

function AuthPage({ onLoginSuccess, validate }) {
    const [isLoginMode, setIsLoginMode] = useState(true)
    const [message, setMessage] = useState({ text: '', type: '' })
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '' })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage({ text: '', type: '' })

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
                    const validationError = validate ? validate(data) : null
                    if (validationError) {
                        setMessage({ text: validationError, type: 'error' })
                    } else {
                        onLoginSuccess(data)
                    }
                } else {
                    setMessage({ text: 'Đăng ký thành công! Vui lòng đăng nhập.', type: 'success' })
                    setIsLoginMode(true)
                    setFormData({ fullName: '', email: '', password: '' })
                }
            } else {
                setMessage({ text: data.message || 'Thao tác thất bại!', type: 'error' })
            }
        } catch (error) {
            setMessage({ text: 'Lỗi kết nối đến server xác thực!', type: 'error' })
        }
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f1f5f9' }}>
            <div style={{ width: '100%', maxWidth: '420px', padding: '40px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '8px', color: '#1e293b' }}>
                    {isLoginMode ? 'Chào mừng trở lại' : 'Tạo tài khoản mới'}
                </h2>
                <p style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
                    {isLoginMode ? 'Đăng nhập để vào hệ thống NihongoBoost' : 'Đăng ký tham gia cộng đồng học tiếng Nhật'}
                </p>

                {message.text && (
                    <div style={{
                        padding: '12px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px', textAlign: 'center',
                        background: message.type === 'success' ? '#f0fdf4' : '#fef2f2',
                        color: message.type === 'success' ? '#16a34a' : '#dc2626',
                        border: `1px solid ${message.type === 'success' ? '#bbf7d0' : '#fecaca'}`
                    }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {!isLoginMode && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500' }}>Họ và tên</label>
                            <input name="fullName" placeholder="Nhập họ tên" value={formData.fullName} onChange={handleChange} required style={inputStyle} />
                        </div>
                    )}

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500' }}>Email</label>
                        <input name="email" type="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} required style={inputStyle} />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500' }}>Mật khẩu</label>
                        <input name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required style={inputStyle} />
                    </div>

                    <button type="submit" style={{ padding: '12px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '6px', marginTop: '8px', fontSize: '16px' }}>
                        {isLoginMode ? 'Đăng nhập' : 'Đăng ký tài khoản'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
                    {isLoginMode ? 'Bạn chưa có tài khoản? ' : 'Bạn đã có tài khoản? '}
                    <span onClick={() => { setIsLoginMode(!isLoginMode); setMessage({ text: '', type: '' }) }} style={{ color: '#4f46e5', cursor: 'pointer', fontWeight: '6px', textDecoration: 'underline' }}>
                        {isLoginMode ? 'Đăng ký ngay' : 'Đăng nhập'}
                    </span>
                </div>
            </div>
        </div>
    )
}

const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }

export default AuthPage