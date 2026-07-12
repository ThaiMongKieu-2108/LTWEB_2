import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/reading'
const PAGE_SIZE = 5
const initialFormData = {
    title: '',
    content: '',
    levelId: 5,
}

function ReadingManager() {
    const [lessons, setLessons] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [message, setMessage] = useState('')
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')

    const loadLessons = async () => {
        try {
            const response = await fetch(API_URL)
            const data = await response.json()
            setLessons(Array.isArray(data) ? data : [])
        } catch (error) {
            setMessage('Không thể kết nối đến máy chủ backend.')
        }
    }

    useEffect(() => {
        loadLessons()
    }, [])

    const filteredItems = lessons.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        return [item.title, item.content].some((value) =>
            String(value || '').toLowerCase().includes(keyword)
        )
    })

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
    const pagedItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((previous) => ({
            ...previous,
            [name]: name === 'levelId' ? Number(value) : value,
        }))
    }

    const resetForm = () => {
        setFormData(initialFormData)
        setEditingId(null)
    }

    const openCreateForm = () => {
        resetForm()
        setViewMode('form')
        setPage(1)
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        const method = editingId ? 'PUT' : 'POST'
        const url = `${API_URL}${editingId ? `/${editingId}` : ''}`

        // Ép kiểu dữ liệu payload gửi đi một cách tường minh để không thể lệch trường
        const payload = {
            title: formData.title,
            content: formData.content,
            levelId: Number(formData.levelId)
        }

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            if (response.ok) {
                setMessage(editingId ? 'Đã cập nhật bài đọc hiểu.' : 'Đã thêm bài đọc hiểu.')
                resetForm()
                setViewMode('list')
                await loadLessons()
            } else {
                const errData = await response.text()
                setMessage(`Thao tác thất bại từ server: ${errData || response.statusText}`)
            }
        } catch (error) {
            setMessage('Lỗi đường truyền mạng, không thể gửi dữ liệu.')
        }
    }

    const handleEdit = (item) => {
        const id = item.readingId || item.readingID
        setEditingId(id)
        setFormData({
            title: item.title || '',
            content: item.content || '',
            levelId: item.levelId || item.levelID || 5,
        })
        setViewMode('form')
    }

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bài đọc này không?')) {
            try {
                const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
                if (response.ok) {
                    setMessage('Đã xóa bài đọc hiểu.')
                    await loadLessons()
                }
            } catch (error) {
                setMessage('Không thể xóa bài viết.')
            }
        }
    }

    return (
        <GenericCrudPanel title="Quản lý bài Đọc hiểu" description="Thêm, sửa và xóa nội dung các bài đọc hiểu tiếng Nhật theo các cấp độ JLPT.">
            {message ? <p className="module-message">{message}</p> : null}

            {viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>
                            Quay lại danh sách
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <input
                                name="title"
                                placeholder="Tiêu đề bài đọc"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />

                            <textarea
                                name="content"
                                placeholder="Nội dung bài đọc tiếng Nhật (Hỗ trợ xuống dòng)..."
                                value={formData.content}
                                onChange={handleChange}
                                rows={10}
                                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit' }}
                                required
                            />

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <label htmlFor="levelId">Cấp độ JLPT ID:</label>
                                <input
                                    id="levelId"
                                    name="levelId"
                                    type="number"
                                    placeholder="Cấp độ (Ví dụ: 1 cho N1, 5 cho N5...)"
                                    value={formData.levelId}
                                    onChange={handleChange}
                                    required
                                />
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
                        <input
                            className="search-input"
                            placeholder="Tìm kiếm theo tiêu đề hoặc nội dung bài học..."
                            value={searchTerm}
                            onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }}
                        />
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm bài mới</button>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th style={{ width: '25%' }}>Tiêu đề</th>
                                    <th style={{ width: '50%' }}>Nội dung vắn tắt</th>
                                    <th style={{ width: '10%' }}>Mã cấp độ</th>
                                    <th style={{ width: '15%' }}>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="empty-state">Chưa có dữ liệu bài học đọc hiểu.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => {
                                        const currentId = item.readingId || item.readingID;
                                        const currentLevel = item.levelId || item.levelID;
                                        return (
                                            <tr key={currentId}>
                                                <td style={{ fontWeight: '500' }}>{item.title}</td>
                                                <td style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '300px' }}>
                                                    {item.content}
                                                </td>
                                                <td>JLPT Level {currentLevel}</td>
                                                <td>
                                                    <button type="button" className="secondary-btn" onClick={() => handleEdit(item)}>Sửa</button>
                                                    <button type="button" className="danger-btn" onClick={() => handleDelete(currentId)}>Xóa</button>
                                                </td>
                                            </tr>
                                        )
                                    })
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

export default ReadingManager