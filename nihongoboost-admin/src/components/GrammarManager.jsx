import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/grammars'
const PAGE_SIZE = 5
const initialFormData = { pattern: '', meaning: '', explanation: '', example: '', jlptLevelID: 5 }

function GrammarManager() {
    const [items, setItems] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')

    const loadItems = async () => {
        const response = await fetch(API_URL)
        const data = await response.json()
        setItems(Array.isArray(data) ? data : [])
    }

    useEffect(() => {
        loadItems()
    }, [])

    const filteredItems = items.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        return [item.pattern, item.meaning].some((value) => String(value || '').toLowerCase().includes(keyword))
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
        const response = await fetch(`${API_URL}${editingId ? `/${editingId}` : ''}`, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        })

        if (response.ok) {
            resetForm()
            setViewMode('list')
            await loadItems()
        }
    }

    return (
        <GenericCrudPanel title="Quản lý ngữ pháp" description="Thêm, sửa và xóa dữ liệu ngữ pháp từ database hiện có.">
            {viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input name="pattern" placeholder="Pattern" value={formData.pattern} onChange={(event) => setFormData({ ...formData, pattern: event.target.value })} required />
                        <input name="meaning" placeholder="Meaning" value={formData.meaning} onChange={(event) => setFormData({ ...formData, meaning: event.target.value })} required />
                        <input name="explanation" placeholder="Explanation" value={formData.explanation} onChange={(event) => setFormData({ ...formData, explanation: event.target.value })} required />
                        <input name="example" placeholder="Example" value={formData.example} onChange={(event) => setFormData({ ...formData, example: event.target.value })} required />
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
                        <input className="search-input" placeholder="Tìm kiếm theo mẫu, nghĩa" value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }} />
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới</button>
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Pattern</th>
                                    <th>Meaning</th>
                                    <th>JLPT</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="empty-state">Chưa có dữ liệu ngữ pháp.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => (
                                        <tr key={item.grammarID}>
                                            <td>{item.pattern}</td>
                                            <td>{item.meaning}</td>
                                            <td>{item.jlptLevelID}</td>
                                            <td>
                                                <button type="button" className="secondary-btn" onClick={() => { setEditingId(item.grammarID); setFormData(item); setViewMode('form') }}>Sửa</button>
                                                <button type="button" className="danger-btn" onClick={async () => { await fetch(`${API_URL}/${item.grammarID}`, { method: 'DELETE' }); loadItems() }}>Xóa</button>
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

export default GrammarManager
