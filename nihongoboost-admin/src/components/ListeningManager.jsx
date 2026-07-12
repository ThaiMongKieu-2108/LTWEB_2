import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/listening'
const PAGE_SIZE = 5
const initialFormData = {
    title: '',
    audioUrl: '',
    transcript: '',
    levelId: 5,
}

function ListeningManager() {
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
        return [item.title, item.transcript, item.audioUrl].some((value) =>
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

        const payload = {
            title: formData.title,
            audioUrl: formData.audioUrl,
            transcript: formData.transcript,
            levelId: Number(formData.levelId)
        }

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            if (response.ok) {
                setMessage(editingId ? 'Đã cập nhật bài nghe hiểu.' : 'Đã thêm bài nghe hiểu.')
                resetForm()
                setViewMode('list')
                await loadLessons()
            } else {
                setMessage('Thao tác thất bại. Vui lòng kiểm tra lại backend.')
            }
        } catch (error) {
            setMessage('Lỗi kết nối đường truyền mạng.')
        }
    }

    const handleEdit = (item) => {
        const id = item.listeningId || item.listeningID
        setEditingId(id)
        setFormData({
            title: item.title || '',
            audioUrl: item.audioUrl || '',
            transcript: item.transcript || '',
            levelId: item.levelId || item.levelID || 5,
        })
        setViewMode('form')
    }

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bài nghe này không?')) {
            try {
                const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
                if (response.ok) {
                    setMessage('Đã xóa bài nghe hiểu thành công.')
                    await loadLessons()
                } else {
                    setMessage('Không thể xóa bài nghe này.')
                }
            } catch (error) {
                setMessage('Lỗi kết nối khi xóa dữ liệu.')
            }
        }
    }

    return (
        <GenericCrudPanel title="Quản lý bài Nghe hiểu" description="Thêm, sửa và xóa nội dung các bài luyện nghe (.mp3) theo các cấp độ JLPT.">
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
                                placeholder="Tiêu đề bài nghe"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />

                            <input
                                name="audioUrl"
                                placeholder="Đường dẫn URL tệp âm thanh (.mp3)"
                                value={formData.audioUrl}
                                onChange={handleChange}
                                required
                            />

                            <textarea
                                name="transcript"
                                placeholder="Script lời thoại hội thoại tiếng Nhật / Bản dịch..."
                                value={formData.transcript}
                                onChange={handleChange}
                                rows={6}
                                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit' }}
                            />

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <label htmlFor="levelId">Cấp độ JLPT ID:</label>
                                <input
                                    id="levelId"
                                    name="levelId"
                                    type="number"
                                    placeholder="Cấp độ ID"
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
                            placeholder="Tìm kiếm theo tiêu đề bài học nghe..."
                            value={searchTerm}
                            onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }}
                        />
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm bài nghe</button>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th style={{ width: '25%' }}>Tiêu đề</th>
                                    <th style={{ width: '40%' }}>Đường dẫn Audio (.mp3)</th>
                                    <th style={{ width: '15%' }}>Cấp độ</th>
                                    <th style={{ width: '20%' }}>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="empty-state">Chưa có dữ liệu bài luyện nghe.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => {
                                        const id = item.listeningId || item.listeningID
                                        return (
                                            <tr key={id}>
                                                <td style={{ fontWeight: '500' }}>{item.title}</td>
                                                <td><code style={{ fontSize: '12px' }}>{item.audioUrl}</code></td>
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

export default ListeningManager