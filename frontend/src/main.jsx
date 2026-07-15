import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

const nativeFetch = window.fetch.bind(window)
window.fetch = async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url
    const isBackendCall = url && url.startsWith('http://localhost:8080/api/')
    if (isBackendCall) {
        const saved = localStorage.getItem('nihongo_user')
        const token = saved ? JSON.parse(saved).token : null
        if (token) {
            init = { ...init, headers: { ...(init.headers || {}), Authorization: `Bearer ${token}` } }
        }
    }

    const response = await nativeFetch(input, init)

    // Phiên đăng nhập cũ không có token (hoặc đã hết hạn) sẽ bị 401 ở mọi API admin.
    // Thay vì để giao diện hiển thị trống trơn không rõ lý do, tự đăng xuất và quay lại màn hình đăng nhập.
    if (isBackendCall && response.status === 401 && localStorage.getItem('nihongo_user')) {
        localStorage.removeItem('nihongo_user')
        window.location.reload()
    }

    return response
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
