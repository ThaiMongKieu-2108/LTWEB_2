import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/kanjis'
const PAGE_SIZE = 5
const initialFormData = {
    character: '',
    meaning: '',
    onyomi: '',
    kunyomi: '',
    strokeCount: 1,
    radical: '',
    jlptLevelID: 5,
}

function KanjiManager() {
    const [items, setItems] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')

    // Bulk Add States
    const [bulkData, setBulkData] = useState('')
    const [bulkJlpt, setBulkJlpt] = useState(5)

    const handleBulkSubmit = async (event) => {
        event.preventDefault()
        setError('')
        if (!bulkData.trim()) {
            setError('Vui lòng nhập dữ liệu Hán tự hàng loạt.')
            return
        }

        const lines = bulkData.split('\n')
        const kanjis = []
        for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed) continue
            
            const parts = trimmed.split('|')
            if (parts.length < 2) {
                setError('Mỗi dòng phải có ít nhất Hán tự và Nghĩa cách nhau bằng dấu | (ví dụ: 水 | Thủy)')
                return
            }

            const [character, meaning, onyomi = '', kunyomi = '', strokeCount = '1', radical = ''] = parts.map(p => p.trim())
            kanjis.push({
                character,
                meaning,
                onyomi,
                kunyomi,
                strokeCount: parseInt(strokeCount, 10) || 1,
                radical,
                jlptLevelID: bulkJlpt
            })
        }

        try {
            const response = await fetch('http://localhost:8080/api/admin/kanjis/bulk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(kanjis),
            })

            if (response.ok) {
                setBulkData('')
                setViewMode('list')
                await loadItems()
            } else {
                const errData = await response.json()
                setError(`Thêm Kanji hàng loạt thất bại: ${errData.message || 'Lỗi không xác định'}`)
            }
        } catch (error) {
            setError('Không thể kết nối đến server để nhập Kanji hàng loạt.')
        }
    }

    const loadItems = async () => {
        try {
            setLoading(true)
            const response = await fetch(API_URL)
            if (!response.ok) {
                throw new Error('Không thể tải dữ liệu Kanji từ backend.')
            }
            const data = await response.json()
            setItems(Array.isArray(data) ? data : [])
            setError('')
        } catch (err) {
            console.error(err)
            setItems([])
            setError(err.message || 'Không thể tải dữ liệu Kanji.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadItems()
    }, [])

    const filteredItems = items.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        return [item.character, item.meaning, item.radical].some((value) => String(value || '').toLowerCase().includes(keyword))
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

            if (!response.ok) {
                throw new Error('Không thể lưu dữ liệu Kanji.')
            }

            setError('')
            resetForm()
            setViewMode('list')
            await loadItems()
        } catch (err) {
            setError(err.message || 'Không thể lưu dữ liệu Kanji.')
        }
    }

    const handleDelete = async (itemId) => {
        try {
            const response = await fetch(`${API_URL}/${itemId}`, { method: 'DELETE' })
            if (!response.ok) {
                throw new Error('Không thể xóa dữ liệu Kanji.')
            }
            await loadItems()
        } catch (err) {
            setError(err.message || 'Không thể xóa dữ liệu Kanji.')
        }
    }

    return (
        <GenericCrudPanel title="Quản lý Kanji" description="Quản lý dữ liệu Kanji từ database hiện có.">
            {error ? <p className="module-description" style={{ color: '#b91c1c' }}>{error}</p> : null}
            {viewMode === 'bulk' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { setBulkData(''); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleBulkSubmit} className="form-grid">
                        <h3 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '18px' }}>Thêm Kanji Hàng Loạt</h3>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: '0 0 16px 0', lineHeight: '1.4' }}>
                            Nhập danh sách chữ Hán (Kanji) của bạn dưới đây. Định dạng mỗi dòng:<br />
                            <code>Ký tự | Nghĩa Hán Việt | Onyomi (tùy chọn) | Kunyomi (tùy chọn) | Số nét (tùy chọn) | Bộ thủ (tùy chọn)</code><br />
                            Ví dụ:<br />
                            <code>水 | Thủy | スイ | みず | 4 | 水</code><br />
                            <code>木 | Mộc | モク | き | 4 | 木</code>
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
                            placeholder="水|Thủy|スイ|みず|4|水&#10;木|Mộc|モク|き|4|木" 
                            value={bulkData} 
                            onChange={(e) => setBulkData(e.target.value)} 
                            required 
                            style={{ fontFamily: 'monospace', height: '180px' }}
                        />

                        <div className="form-actions">
                            <button type="submit" className="primary-btn">Nhập {bulkData.split('\n').filter(l => l.trim()).length} chữ Hán</button>
                            <button type="button" className="secondary-btn" onClick={() => { setBulkData(''); setViewMode('list') }}>Hủy</button>
                        </div>
                    </form>
                </div>
            ) : viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input name="character" placeholder="Character" value={formData.character} onChange={(event) => setFormData({ ...formData, character: event.target.value })} required />
                        <input name="meaning" placeholder="Meaning" value={formData.meaning} onChange={(event) => setFormData({ ...formData, meaning: event.target.value })} required />
                        <input name="onyomi" placeholder="Onyomi" value={formData.onyomi} onChange={(event) => setFormData({ ...formData, onyomi: event.target.value })} />
                        <input name="kunyomi" placeholder="Kunyomi" value={formData.kunyomi} onChange={(event) => setFormData({ ...formData, kunyomi: event.target.value })} />
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Số nét vẽ (Không âm)</label>
                            <input name="strokeCount" type="number" min="1" placeholder="Stroke Count (không âm)" value={formData.strokeCount} onChange={(event) => setFormData({ ...formData, strokeCount: Number(event.target.value) })} required />
                        </div>
                        
                        <input name="radical" placeholder="Radical" value={formData.radical} onChange={(event) => setFormData({ ...formData, radical: event.target.value })} />
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Cấp độ JLPT</label>
                            <select name="jlptLevelID" value={formData.jlptLevelID} onChange={(event) => setFormData({ ...formData, jlptLevelID: Number(event.target.value) })} required>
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
                    <div className="toolbar toolbar-between">
                        <input className="search-input" placeholder="Tìm kiếm theo ký tự, nghĩa" value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }} />
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="secondary-btn" onClick={() => setViewMode('bulk')}>Thêm hàng loạt</button>
                            <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới</button>
                        </div>
                    </div>
                    <div className="table-wrapper">
                        {loading ? (
                            <p>Đang tải dữ liệu...</p>
                        ) : (
                            <table>
                                <thead>
                                    <tr>
                                        <th>Kanji</th>
                                        <th>Meaning</th>
                                        <th>JLPT</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pagedItems.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="empty-state">{error ? 'Không thể tải dữ liệu.' : 'Chưa có dữ liệu Kanji.'}</td>
                                        </tr>
                                    ) : (
                                        pagedItems.map((item) => (
                                            <tr key={item.kanjiID}>
                                                <td>{item.character}</td>
                                                <td>{item.meaning}</td>
                                                <td>{item.jlptLevelID}</td>
                                                <td>
                                                    <button type="button" className="secondary-btn" onClick={() => { setEditingId(item.kanjiID); setFormData(item); setViewMode('form') }}>Sửa</button>
                                                    <button type="button" className="danger-btn" onClick={() => handleDelete(item.kanjiID)}>Xóa</button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        )}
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

export default KanjiManager
