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
            {viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input name="character" placeholder="Character" value={formData.character} onChange={(event) => setFormData({ ...formData, character: event.target.value })} required />
                        <input name="meaning" placeholder="Meaning" value={formData.meaning} onChange={(event) => setFormData({ ...formData, meaning: event.target.value })} required />
                        <input name="onyomi" placeholder="Onyomi" value={formData.onyomi} onChange={(event) => setFormData({ ...formData, onyomi: event.target.value })} />
                        <input name="kunyomi" placeholder="Kunyomi" value={formData.kunyomi} onChange={(event) => setFormData({ ...formData, kunyomi: event.target.value })} />
                        <input name="strokeCount" type="number" placeholder="Stroke Count" value={formData.strokeCount} onChange={(event) => setFormData({ ...formData, strokeCount: Number(event.target.value) })} />
                        <input name="radical" placeholder="Radical" value={formData.radical} onChange={(event) => setFormData({ ...formData, radical: event.target.value })} />
                        <input name="jlptLevelID" type="number" placeholder="JLPT Level" value={formData.jlptLevelID} onChange={(event) => setFormData({ ...formData, jlptLevelID: Number(event.target.value) })} />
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
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới</button>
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
