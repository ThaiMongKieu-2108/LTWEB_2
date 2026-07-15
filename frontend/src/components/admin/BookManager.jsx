import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/books'
const PAGE_SIZE = 5
const initialFormData = { title: '', description: '', fileUrl: '', coverUrl: '', jlptLevelID: 5 }

function BookManager() {
    const [items, setItems] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterLevel, setFilterLevel] = useState('all')
    const [message, setMessage] = useState('')
    const [uploading, setUploading] = useState(false)

    const loadItems = async () => {
        try {
            const response = await fetch(API_URL)
            if (response.ok) {
                const data = await response.json()
                setItems(Array.isArray(data) ? data : [])
            }
        } catch (err) {
            console.error("Lỗi nạp sách:", err)
        }
    }

    const handleFileUpload = async (e, field) => {
        const file = e.target.files[0]
        if (!file) return

        const formDataUpload = new FormData()
        formDataUpload.append('file', file)

        setUploading(true)
        try {
            const response = await fetch('http://localhost:8080/api/admin/books/upload', {
                method: 'POST',
                body: formDataUpload,
            })

            if (response.ok) {
                const data = await response.json()
                setFormData(prev => ({
                    ...prev,
                    [field]: data.fileUrl
                }))
                alert('Tải file lên thành công!')
            } else {
                const err = await response.json()
                alert(err.message || 'Lỗi tải file lên.')
            }
        } catch (err) {
            console.error(err)
            alert('Lỗi kết nối tải file.')
        } finally {
            setUploading(false)
        }
    }

    useEffect(() => {
        loadItems()
    }, [])

    const filteredItems = items.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        const matchesKeyword = [item.title, item.description].some((value) => String(value || '').toLowerCase().includes(keyword))
        const matchesLevel = filterLevel === 'all' || item.jlptLevelID === Number(filterLevel)
        return matchesKeyword && matchesLevel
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
        const method = editingId ? 'PUT' : 'POST'
        const url = `${API_URL}${editingId ? `/${editingId}` : ''}`
        
        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (response.ok) {
                setMessage(editingId ? 'Đã cập nhật sách thành công.' : 'Đã thêm sách thành công.')
                resetForm()
                setViewMode('list')
                await loadItems()
            } else {
                const err = await response.json()
                alert(err.message || 'Lỗi lưu sách.')
            }
        } catch (err) {
            console.error(err)
            alert('Lỗi kết nối đến server.')
        }
    }

    const handleEdit = (item) => {
        setEditingId(item.bookID)
        setFormData({
            title: item.title || '',
            description: item.description || '',
            fileUrl: item.fileUrl || '',
            coverUrl: item.coverUrl || '',
            jlptLevelID: item.jlptLevelID || 5,
        })
        setViewMode('form')
    }

    const handleDelete = async (id) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa sách này?")) return
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            if (response.ok) {
                setMessage('Đã xóa sách.')
                await loadItems()
            }
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <GenericCrudPanel title="Quản lý Thư viện" description="Quản lý các tài liệu học tập, sách PDF/EPUB/AZW3 cho học viên.">
            {message ? <p className="module-message">{message}</p> : null}
            {viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { setFormData(initialFormData); setEditingId(null); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input 
                            name="title" 
                            placeholder="Tiêu đề sách" 
                            value={formData.title} 
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })} 
                            required 
                        />
                        <textarea 
                            name="description" 
                            placeholder="Mô tả sách" 
                            value={formData.description} 
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
                            rows={3}
                        />
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-light)' }}>File sách PDF / EPUB / AZW3 (URL hoặc Tải lên trực tiếp)</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input
                                    name="fileUrl"
                                    placeholder="Đường dẫn file sách (PDF/EPUB/AZW3 hoặc link, ví dụ: https://...)"
                                    value={formData.fileUrl}
                                    onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
                                    required
                                    style={{ flex: 1 }}
                                />
                                <div style={{ position: 'relative' }}>
                                    <button type="button" className="secondary-btn" style={{ height: '100%', whiteSpace: 'nowrap' }} disabled={uploading}>
                                        {uploading ? 'Tải lên...' : '📂 Tải lên sách'}
                                    </button>
                                    <input
                                        type="file"
                                        accept=".pdf,.epub,.azw3"
                                        onChange={(e) => handleFileUpload(e, 'fileUrl')}
                                        disabled={uploading}
                                        style={{ 
                                            position: 'absolute', 
                                            top: 0, 
                                            left: 0, 
                                            width: '100%', 
                                            height: '100%', 
                                            opacity: 0, 
                                            cursor: 'pointer' 
                                        }} 
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-light)' }}>Hình ảnh bìa sách (URL hoặc Tải lên trực tiếp)</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input 
                                    name="coverUrl" 
                                    placeholder="Đường dẫn ảnh bìa sách (Tùy chọn)" 
                                    value={formData.coverUrl} 
                                    onChange={(e) => setFormData({ ...formData, coverUrl: e.target.value })} 
                                    style={{ flex: 1 }}
                                />
                                <div style={{ position: 'relative' }}>
                                    <button type="button" className="secondary-btn" style={{ height: '100%', whiteSpace: 'nowrap' }} disabled={uploading}>
                                        {uploading ? 'Tải lên...' : '🖼️ Tải lên Ảnh'}
                                    </button>
                                    <input 
                                        type="file" 
                                        accept="image/*" 
                                        onChange={(e) => handleFileUpload(e, 'coverUrl')} 
                                        disabled={uploading}
                                        style={{ 
                                            position: 'absolute', 
                                            top: 0, 
                                            left: 0, 
                                            width: '100%', 
                                            height: '100%', 
                                            opacity: 0, 
                                            cursor: 'pointer' 
                                        }} 
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Cấp độ JLPT phù hợp</label>
                            <select 
                                name="jlptLevelID" 
                                value={formData.jlptLevelID} 
                                onChange={(e) => setFormData({ ...formData, jlptLevelID: Number(e.target.value) })} 
                                required
                            >
                                <option value={5}>JLPT N5</option>
                                <option value={4}>JLPT N4</option>
                                <option value={3}>JLPT N3</option>
                                <option value={2}>JLPT N2</option>
                                <option value={1}>JLPT N1</option>
                            </select>
                        </div>
                        
                        <div className="form-actions">
                            <button type="submit" className="primary-btn">{editingId ? 'Cập nhật' : 'Thêm mới'}</button>
                            <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Hủy</button>
                        </div>
                    </form>
                </div>
            ) : (
                <div>
                    <div className="toolbar toolbar-between" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <div style={{ display: 'flex', gap: '10px', flex: 1, minWidth: '300px' }}>
                            <input 
                                className="search-input" 
                                placeholder="Tìm kiếm theo tiêu đề, mô tả" 
                                value={searchTerm} 
                                onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} 
                            />
                            <select 
                                style={{ 
                                    width: '130px', 
                                    padding: '10px 14px', 
                                    border: '1px solid var(--color-border)', 
                                    borderRadius: '10px', 
                                    background: 'var(--color-bg-card)', 
                                    color: 'var(--color-text-title)',
                                    outline: 'none'
                                }} 
                                value={filterLevel} 
                                onChange={(e) => { setFilterLevel(e.target.value); setPage(1); }}
                            >
                                <option value="all">Tất cả cấp độ</option>
                                <option value="5">JLPT N5</option>
                                <option value="4">JLPT N4</option>
                                <option value="3">JLPT N3</option>
                                <option value="2">JLPT N2</option>
                                <option value="1">JLPT N1</option>
                            </select>
                        </div>
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới sách</button>
                    </div>
                    
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Ảnh bìa</th>
                                    <th>Tiêu đề sách</th>
                                    <th>Cấp độ</th>
                                    <th>Đường dẫn file</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="empty-state">Chưa có tài liệu sách nào.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => (
                                        <tr key={item.bookID}>
                                            <td>
                                                <img 
                                                    src={item.coverUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=100&q=80'} 
                                                    alt="Cover" 
                                                    style={{ width: '45px', height: '60px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--color-border)' }} 
                                                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=100&q=80' }}
                                                />
                                            </td>
                                            <td>
                                                <strong>{item.title}</strong>
                                                <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {item.description}
                                                </div>
                                            </td>
                                            <td>JLPT N{item.jlptLevelID}</td>
                                            <td style={{ fontSize: '12px', fontFamily: 'monospace', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                <a href={item.fileUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary-light)' }}>{item.fileUrl}</a>
                                            </td>
                                            <td>
                                                <button type="button" className="secondary-btn" onClick={() => handleEdit(item)}>Sửa</button>
                                                <button type="button" className="danger-btn" onClick={() => handleDelete(item.bookID)}>Xóa</button>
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

export default BookManager
