import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/topics'
const PAGE_SIZE = 10
const initialFormData = { name: '', jlptLevelID: 5 }

function TopicManager() {
    const [items, setItems] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const [message, setMessage] = useState('')

    const loadItems = async () => {
        try {
            const response = await fetch(API_URL)
            const data = await response.json()
            setItems(Array.isArray(data) ? data : [])
        } catch (err) {
            setMessage('Không thể kết nối đến máy chủ backend.')
        }
    }

    useEffect(() => {
        loadItems()
    }, [])

    const filteredItems = items.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        return String(item.name || '').toLowerCase().includes(keyword)
    })

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
    const pagedItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const resetForm = () => {
        setFormData(initialFormData)
        setEditingId(null)
        setMessage('')
    }

    const openCreateForm = () => {
        resetForm()
        setViewMode('form')
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        const method = editingId ? 'PUT' : 'POST'
        try {
            const response = await fetch(`${API_URL}${editingId ? `/${editingId}` : ''}`, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (response.ok) {
                resetForm()
                setViewMode('list')
                await loadItems()
            } else {
                const errData = await response.json()
                setMessage(errData.message || 'Lỗi thao tác dữ liệu.')
            }
        } catch (err) {
            setMessage('Lỗi kết nối server.')
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa chủ đề này không?')) {
            try {
                const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
                if (response.ok) {
                    await loadItems()
                } else {
                    alert('Lỗi khi xóa chủ đề.')
                }
            } catch (err) {
                alert('Lỗi kết nối server.')
            }
        }
    }

    return (
        <GenericCrudPanel title="Quản lý Chủ đề Từ vựng" description="Quản lý các chủ đề phân loại từ vựng phục vụ học viên học tập.">
            {message && <p className="module-message" style={{ color: 'red', marginBottom: '10px' }}>{message}</p>}
            
            {viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <input 
                                name="name" 
                                placeholder="Tên chủ đề (ví dụ: Gia đình, Du lịch...)" 
                                value={formData.name} 
                                onChange={(event) => setFormData({ ...formData, name: event.target.value })} 
                                required 
                            />
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <label style={{ fontSize: '13px', color: 'var(--color-text-light)', fontWeight: 'bold' }}>Cấp độ JLPT:</label>
                                <select 
                                    name="jlptLevelID" 
                                    value={formData.jlptLevelID} 
                                    onChange={(event) => setFormData({ ...formData, jlptLevelID: Number(event.target.value) })} 
                                    required
                                >
                                    <option value={5}>JLPT N5</option>
                                    <option value={4}>JLPT N4</option>
                                    <option value={3}>JLPT N3</option>
                                    <option value={2}>JLPT N2</option>
                                    <option value={1}>JLPT N1</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="form-actions" style={{ marginTop: '20px' }}>
                            <button type="submit" className="primary-btn">{editingId ? 'Cập nhật' : 'Thêm mới'}</button>
                            <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Hủy</button>
                        </div>
                    </form>
                </div>
            ) : (
                <div>
                    <div className="toolbar toolbar-between">
                        <input className="search-input" placeholder="Tìm kiếm theo tên chủ đề" value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }} />
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới</button>
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Tên chủ đề</th>
                                    <th>Cấp độ JLPT</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="empty-state">Chưa có chủ đề nào được tạo.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => (
                                        <tr key={item.topicID}>
                                            <td>{item.topicID}</td>
                                            <td>{item.name}</td>
                                            <td>N{item.jlptLevelID}</td>
                                            <td>
                                                <button type="button" className="secondary-btn" onClick={() => { setEditingId(item.topicID); setFormData({ name: item.name, jlptLevelID: item.jlptLevelID }); setViewMode('form') }}>Sửa</button>
                                                <button type="button" className="danger-btn" onClick={() => handleDelete(item.topicID)}>Xóa</button>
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

export default TopicManager
