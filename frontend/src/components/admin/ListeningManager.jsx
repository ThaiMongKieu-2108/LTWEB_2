import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/listening'
const UPLOAD_URL = 'http://localhost:8080/api/admin/books/upload'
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
    const [uploading, setUploading] = useState(false)

    const handleAudioUpload = async (event) => {
        const file = event.target.files[0]
        if (!file) return

        const uploadData = new FormData()
        uploadData.append('file', file)

        setUploading(true)
        try {
            const response = await fetch(UPLOAD_URL, { method: 'POST', body: uploadData })
            if (response.ok) {
                const data = await response.json()
                setFormData((previous) => ({ ...previous, audioUrl: data.fileUrl }))
            } else {
                const err = await response.json()
                alert(err.message || 'Lỗi tải file âm thanh lên.')
            }
        } catch (error) {
            alert('Lỗi kết nối khi tải file âm thanh.')
        } finally {
            setUploading(false)
        }
    }

    // Bulk Add States
    const [bulkData, setBulkData] = useState('')
    const [bulkJlpt, setBulkJlpt] = useState(5)

    const handleBulkSubmit = async (event) => {
        event.preventDefault()
        setMessage('')
        if (!bulkData.trim()) return

        const lines = bulkData.split('\n')
        const items = []
        for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed) continue
            
            const parts = trimmed.split('|')
            if (parts.length < 3) {
                setMessage('Mỗi dòng phải có Tiêu đề, URL âm thanh và Transcript cách nhau bằng dấu | (Tiêu đề | URL âm thanh | Transcript)')
                return
            }

            const [title, audioUrl, transcript] = parts.map(p => p.trim())
            items.push({
                title,
                audioUrl,
                transcript,
                levelId: bulkJlpt
            })
        }

        try {
            const response = await fetch('http://localhost:8080/api/admin/listening/bulk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(items),
            })

            if (response.ok) {
                setMessage(`Đã thêm thành công ${items.length} bài nghe!`)
                setBulkData('')
                setViewMode('list')
                await loadLessons()
            } else {
                const errData = await response.json()
                setMessage(`Thêm bài nghe hàng loạt thất bại: ${errData.message || 'Lỗi không xác định'}`)
            }
        } catch (error) {
            setMessage('Không thể kết nối đến server để nhập bài nghe hàng loạt.')
        }
    }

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

            {viewMode === 'bulk' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { setBulkData(''); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleBulkSubmit} className="form-grid">
                        <h3 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '18px' }}>Thêm Bài Nghe Hàng Loạt</h3>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: '0 0 16px 0', lineHeight: '1.4' }}>
                            Nhập danh sách bài nghe hiểu của bạn dưới đây. Định dạng mỗi dòng:<br />
                            <code>Tiêu đề bài nghe | Đường dẫn tệp .mp3 | Lời thoại transcript</code><br />
                            Ví dụ:<br />
                            <code>🎧 Giao tiếp cơ bản | http://example.com/audio1.mp3 | A: こんにちは。 B: こんにちは。</code><br />
                            <code>🎧 Tại sân ga | http://example.com/audio2.mp3 | A: 電車 là khi nào đến? B: Sắp đến rồi.</code>
                        </p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxWidth: '300px', marginBottom: '12px' }}>
                            <label style={{ color: 'var(--color-text-light)', fontSize: '13px', fontWeight: 'bold' }}>Cấp độ JLPT áp dụng chung</label>
                            <select value={bulkJlpt} onChange={(e) => setBulkJlpt(Number(e.target.value))}>
                                <option value={5}>JLPT N5</option>
                                <option value={4}>JLPT N4</option>
                                <option value={3}>JLPT N3</option>
                                <option value={2}>JLPT N2</option>
                                <option value={1}>JLPT N1</option>
                            </select>
                        </div>

                        <textarea 
                            rows={10} 
                            placeholder="Tiêu đề bài nghe 1|URL audio 1|Transcript 1&#10;Tiêu đề bài nghe 2|URL audio 2|Transcript 2" 
                            value={bulkData} 
                            onChange={(e) => setBulkData(e.target.value)} 
                            required 
                            style={{ fontFamily: 'monospace', height: '180px' }}
                        />

                        <div className="form-actions">
                            <button type="submit" className="primary-btn">Nhập {bulkData.split('\n').filter(l => l.trim()).length} bài nghe</button>
                            <button type="button" className="secondary-btn" onClick={() => { setBulkData(''); setViewMode('list') }}>Hủy</button>
                        </div>
                    </form>
                </div>
            ) : viewMode === 'form' ? (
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

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-light)' }}>Tệp âm thanh .mp3 (URL hoặc Tải lên trực tiếp)</label>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <input
                                        name="audioUrl"
                                        placeholder="Đường dẫn URL tệp âm thanh (.mp3)"
                                        value={formData.audioUrl}
                                        onChange={handleChange}
                                        required
                                        style={{ flex: 1 }}
                                    />
                                    <div style={{ position: 'relative' }}>
                                        <button type="button" className="secondary-btn" style={{ height: '100%', whiteSpace: 'nowrap' }} disabled={uploading}>
                                            {uploading ? 'Tải lên...' : '🎧 Tải lên MP3'}
                                        </button>
                                        <input
                                            type="file"
                                            accept=".mp3,audio/mpeg"
                                            onChange={handleAudioUpload}
                                            disabled={uploading}
                                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                                        />
                                    </div>
                                </div>
                                {formData.audioUrl ? (
                                    <audio controls src={formData.audioUrl} style={{ width: '100%', marginTop: '4px' }} />
                                ) : null}
                            </div>

                            <textarea
                                name="transcript"
                                placeholder="Script lời thoại hội thoại tiếng Nhật / Bản dịch..."
                                value={formData.transcript}
                                onChange={handleChange}
                                rows={6}
                                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit' }}
                            />

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <label htmlFor="levelId">Cấp độ JLPT:</label>
                                <select 
                                    id="levelId"
                                    name="levelId"
                                    value={formData.levelId}
                                    onChange={handleChange}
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
                        <input
                            className="search-input"
                            placeholder="Tìm kiếm theo tiêu đề hoặc nội dung bài học..."
                            value={searchTerm}
                            onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }}
                        />
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="secondary-btn" onClick={() => setViewMode('bulk')}>Thêm hàng loạt</button>
                            <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm bài mới</button>
                        </div>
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