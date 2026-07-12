import { useState } from 'react'

function AdminUserPreview() {
    // Giả lập trạng thái hoạt động của Client Frontend
    const [isClientRunning, setIsClientRunning] = useState(true)

    const userModules = [
        { name: 'Học Từ vựng & Flashcard SRS', status: 'Sẵn sàng', path: '/srs-cards', color: '#4caf50' },
        { name: 'Luyện Đọc hiểu JLPT', status: 'Sẵn sàng', path: '/reading', color: '#4caf50' },
        { name: 'Luyện Nghe hiểu âm thanh', status: 'Sẵn sàng', path: '/listening', color: '#4caf50' },
        { name: 'Phòng Thi thử Mock Exam', status: 'Đang phát triển', path: '/mock-exams', color: '#ff9800' },
        { name: 'Trợ lý Học tập AI Chat', status: 'Sẵn sàng', path: '/ai-chat', color: '#2196f3' },
    ]

    const handleOpenFrontend = () => {
        // Mở trực tiếp cổng chạy mặc định của Vite Frontend ở tab mới
        window.open('http://localhost:5174', '_blank')
    }

    return (
        <div className="preview-container" style={{ padding: '20px', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div className="preview-header" style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
                <div>
                    <h3 style={{ margin: 0, fontSize: '18px', color: '#333' }}>Cổng liên kết Giao diện Người dùng (User UI)</h3>
                    <p style={{ margin: '5px 0 0', fontSize: '14px', color: '#666' }}>Theo dõi và kiểm thử trải nghiệm của học viên trực tiếp từ hệ thống quản trị.</p>
                </div>
            </div>

            <div className="simulator-status-card" style={{ background: '#f8f9fa', padding: '15px', borderRadius: '6px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: isClientRunning ? '#4caf50' : '#f44336', display: 'inline-block' }}></span>
                    <div>
                        <strong style={{ fontSize: '15px' }}>Trạng thái kết nối dịch vụ người dùng:</strong>
                        <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>
                            {isClientRunning ? 'Ứng dụng Học viên đang mở trên cổng kết nối cục bộ.' : 'Ứng dụng đang ngoại tuyến.'}
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    className="primary-btn"
                    onClick={handleOpenFrontend}
                    style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}
                >
                    Truy cập trang Học viên ↗
                </button>
            </div>

            <h4 style={{ fontSize: '15px', marginBottom: '10px', color: '#444' }}>Cấu trúc phân hệ trải nghiệm phía Người dùng:</h4>
            <div className="table-wrapper">
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f1f5f9' }}>
                            <th style={{ padding: '10px' }}>Tên phân hệ chức năng</th>
                            <th style={{ padding: '10px' }}>Đường dẫn (Route)</th>
                            <th style={{ padding: '10px' }}>Trạng thái kiểm thử</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userModules.map((mod, index) => (
                            <tr key={index} style={{ borderBottom: '1px solid #edf2f7' }}>
                                <td style={{ padding: '12px 10px', fontWeight: '500' }}>{mod.name}</td>
                                <td style={{ padding: '12px 10px' }}><code>{mod.path}</code></td>
                                <td style={{ padding: '12px 10px' }}>
                                    <span style={{ color: '#fff', background: mod.color, padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                                        {mod.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="preview-note" style={{ marginTop: '20px', fontSize: '12px', color: '#ef4444', backgroundColor: '#fef2f2', padding: '10px', borderRadius: '4px', border: '1px solid #fee2e2' }}>
                💡 <strong>Mẹo kiểm thử:</strong> Hãy chắc chắn rằng bạn đã mở một Terminal mới, di chuyển vào thư mục <code>frontend</code> (song song với thư mục <code>nihongoboost-admin</code> hiện tại) và khởi chạy lệnh <code>npm run dev</code> trước khi bấm nút liên kết phía trên.
            </p>
        </div>
    )
}

export default AdminUserPreview