import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/exams'
const PAGE_SIZE = 5
const initialFormData = {
    name: '',
    duration: 120,
    levelId: 5,
}

function ExamManager() {
    const [exams, setExams] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [message, setMessage] = useState('')
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')

    const loadExams = async () => {
        try {
            const response = await fetch(API_URL)
            const data = await response.json()
            setExams(Array.isArray(data) ? data : [])
        } catch (error) {
            setMessage('Không thể kết nối đến máy chủ backend.')
        }
    }

    useEffect(() => {
        loadExams()
    }, [])

    const filteredItems = exams.filter((item) =>
        String(item.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    )

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
    const pagedItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((previous) => ({
            ...previous,
            [name]: name === 'title' ? value : Number(value)
        }))
    }

    // Xử lý riêng cho trường text 'name' tránh lỗi ép kiểu nhầm Number
    const handleNameChange = (event) => {
        setFormData(prev => ({ ...prev, name: event.target.value }))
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

        const payload = {
            name: formData.name,
            duration: Number(formData.duration),
            levelId: Number(formData.levelId)
        }

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            if (response.ok) {
                setMessage(editingId ? 'Đã cập nhật cấu hình đề thi.' : 'Đã thêm đề thi thử mới.')
                resetForm()
                setViewMode('list')
                await loadExams()
            } else {
                setMessage('Lỗi đồng bộ dữ liệu với server.')
            }
        } catch (error) {
            setMessage('Lỗi kết nối mạng.')
        }
    }

    const handleEdit = (item) => {
        const id = item.examId || item.examID
        setEditingId(id)
        setFormData({
            name: item.name || '',
            duration: item.duration || 120,
            levelId: item.levelId || item.levelID || 5,
        })
        setViewMode('form')
    }

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bộ đề thi này không?')) {
            try {
                const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
                if (response.ok) {
                    setMessage('Đã xóa đề thi thử thành công.')
                    await loadExams()
                } else {
                    setMessage('Không thể thực hiện lệnh xóa đề thi.')
                }
            } catch (error) {
                setMessage('Lỗi kết nối cục bộ.')
            }
        }
    }

    return (
        <GenericCrudPanel title="Quản lý Đề Thi Thử" description="Quản lý danh sách, cấu hình phòng thi trực tuyến và gán cấp độ đề thi JLPT.">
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
                                name="name"
                                placeholder="Tên bộ đề thi thử (Ví dụ: Đề thi thử JLPT N2 - Số 01)"
                                value={formData.name}
                                onChange={handleNameChange}
                                required
                            />

                            <input
                                name="duration"
                                type="number"
                                placeholder="Tổng thời gian làm bài (Phút)"
                                value={formData.duration}
                                onChange={handleChange}
                                required
                            />

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <label htmlFor="levelId">Cấp độ JLPT ID:</label>
                                <input
                                    id="levelId"
                                    name="levelId"
                                    type="number"
                                    placeholder="Cấp độ ID (1-5)"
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
                            placeholder="Tìm kiếm theo tên bộ đề thi..."
                            value={searchTerm}
                            onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }}
                        />
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm đề thi mới</button>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th style={{ width: '45%' }}>Tên đề thi</th>
                                    <th style={{ width: '20%' }}>Thời gian quy định</th>
                                    <th style={{ width: '15%' }}>Cấp độ</th>
                                    <th style={{ width: '20%' }}>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="empty-state">Chưa có dữ liệu đề thi thử.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => {
                                        const id = item.examId || item.examID
                                        return (
                                            <tr key={id}>
                                                <td style={{ fontWeight: '500' }}>{item.name}</td>
                                                <td>{item.duration} phút</td>
                                                <td>JLPT Level {item.levelId || item.levelID}</td>
                                                <td>
                                                    <button type="button" className="secondary-btn" onClick={() => handleEdit(item)}>Sửa</button>
                                                    <button type="button" className="danger-btn" onClick={() => handleDelete(id)}>Xóa</button>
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

export default ExamManager