import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/users'
const PAGE_SIZE = 5
const initialFormData = {
    fullName: '',
    email: '',
    password: '',
    avatar: '',
    roleID: 3,       // Khớp với Role mẫu (3 = Student)
    status: 'PENDING', // Theo đúng giá trị mặc định của bảng DB mới
}

function UserManager() {
    const [items, setItems] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')

    const loadItems = async () => {
        try {
            const response = await fetch(API_URL)
            const data = await response.json()
            setItems(Array.isArray(data) ? data : [])
        } catch (error) {
            console.error("Không thể kết nối đến máy chủ API:", error)
        }
    }

    useEffect(() => {
        loadItems()
    }, [])

    const filteredItems = items.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        return [item.fullName, item.email, item.status].some((value) =>
            String(value || '').toLowerCase().includes(keyword)
        )
    })

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
    const pagedItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const resetForm = () => {
        setFormData(initialFormData)
        setEditingId(null)
    }

    const openCreateForm = () => {
        resetForm()
        setViewMode('form')
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        const basePayload = {
            fullName: formData.fullName,
            email: formData.email,
            avatar: formData.avatar,
            roleID: Number(formData.roleID),
            status: formData.status.toUpperCase(),
        }

        // Nếu đang sửa và ô mật khẩu trống -> không gửi trường password lên để tránh đè mất pass cũ
        const payload = editingId
            ? { ...basePayload, ...(formData.password ? { password: formData.password } : {}) }
            : { ...basePayload, password: formData.password }

        const method = editingId ? 'PUT' : 'POST'

        try {
            const response = await fetch(`${API_URL}${editingId ? `/${editingId}` : ''}`, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            if (response.ok) {
                resetForm()
                setViewMode('list')
                await loadItems()
            } else {
                const errorText = await response.text()
                window.alert(`Không thể lưu người dùng. ${errorText || 'Vui lòng kiểm tra dữ liệu và thử lại.'}`)
            }
        } catch (error) {
            window.alert('Không thể kết nối đến Server!')
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa người dùng này không?')) return

        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            if (response.ok) {
                await loadItems()
            } else {
                window.alert('Xóa tài khoản người dùng thất bại!')
            }
        } catch (error) {
            window.alert('Lỗi kết nối mạng khi thực hiện xóa!')
        }
    }

    return (
        <GenericCrudPanel title="Quản lý User" description="Quản lý tài khoản người dùng và vai trò phân quyền trong hệ thống.">
            {viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input name="fullName" placeholder="Họ và tên" value={formData.fullName} onChange={(event) => setFormData({ ...formData, fullName: event.target.value })} required />
                        <input name="email" type="email" placeholder="Địa chỉ Email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} required />
                        <input name="password" type="password" placeholder={editingId ? 'Để trống nếu giữ nguyên mật khẩu cũ' : 'Mật khẩu đăng nhập'} value={formData.password} onChange={(event) => setFormData({ ...formData, password: event.target.value })} required={!editingId} />
                        <input name="avatar" placeholder="Đường dẫn URL ảnh đại diện (Avatar)" value={formData.avatar} onChange={(event) => setFormData({ ...formData, avatar: event.target.value })} />

                        {/* Lựa chọn vai trò (RoleID) */}
                        <select name="roleID" value={formData.roleID} onChange={(event) => setFormData({ ...formData, roleID: event.target.value })}>
                            <option value={3}>Student (Học viên)</option>
                            <option value={2}>Teacher (Giáo viên)</option>
                            <option value={1}>Admin (Quản trị viên)</option>
                        </select>

                        {/* Lựa chọn trạng thái tài khoản phù hợp quy định DB */}
                        <select name="status" value={formData.status} onChange={(event) => setFormData({ ...formData, status: event.target.value })}>
                            <option value="PENDING">Pending (Chờ duyệt)</option>
                            <option value="ACTIVE">Active (Hoạt động)</option>
                            <option value="BANNED">Banned (Khóa tài khoản)</option>
                        </select>

                        <div className="form-actions">
                            <button type="submit" className="primary-btn">{editingId ? 'Cập nhật tài khoản' : 'Thêm tài khoản mới'}</button>
                            <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Hủy bỏ</button>
                        </div>
                    </form>
                </div>
            ) : (
                <div>
                    <div className="toolbar toolbar-between">
                        <input className="search-input" placeholder="Tìm kiếm theo tên, email, trạng thái..." value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }} />
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới</button>
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Avatar</th>
                                    <th>Họ tên</th>
                                    <th>Email</th>
                                    <th>Quyền hạn</th>
                                    <th>Trạng thái</th>
                                    <th>Ngày tạo</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="empty-state">Không tìm thấy người dùng phù hợp.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => (
                                        <tr key={item.userID}>
                                            <td>
                                                {item.avatar ? (
                                                    <img className="avatar-cell" src={item.avatar} alt={item.fullName} />
                                                ) : (
                                                    <div className="avatar-placeholder">{(item.fullName || 'U').charAt(0).toUpperCase()}</div>
                                                )}
                                            </td>
                                            <td>{item.fullName}</td>
                                            <td>{item.email}</td>
                                            <td>
                                                {item.roleID === 1 ? '🥇 Admin' : item.roleID === 2 ? '🥈 Teacher' : '🥉 Student'}
                                            </td>
                                            <td>
                                                <span className={`status-badge ${(item.status || '').toLowerCase()}`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td>{item.createdAt ? new Date(item.createdAt).toLocaleString('vi-VN') : '—'}</td>
                                            <td>
                                                <button type="button" className="secondary-btn" onClick={() => {
                                                    setEditingId(item.userID);
                                                    setFormData({
                                                        fullName: item.fullName || '',
                                                        email: item.email || '',
                                                        password: '',
                                                        avatar: item.avatar || '',
                                                        roleID: item.roleID || 3,
                                                        status: item.status || 'PENDING'
                                                    });
                                                    setViewMode('form')
                                                }}>Sửa</button>
                                                {" "}
                                                <button type="button" className="danger-btn" onClick={() => handleDelete(item.userID)}>Xóa</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    {totalPages > 1 ? (
                        <div className="page-controls">
                            <button type="button" className="secondary-btn" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Trước</button>
                            <span>Trang {page} / {totalPages}</span>
                            <button type="button" className="secondary-btn" disabled={page === totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}>Sau</button>
                        </div>
                    ) : null}
                </div>
            )}
        </GenericCrudPanel>
    )
}

export default UserManager