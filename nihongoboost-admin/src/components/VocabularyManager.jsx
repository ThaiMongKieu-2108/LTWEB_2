import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'

const API_URL = 'http://localhost:8080/api/admin/vocabularies'
const PAGE_SIZE = 5
const initialFormData = {
    word: '',
    reading: '',
    meaning: '',
    example: '',
    jlptLevelID: 5,
    topicID: 1,
}

function VocabularyManager() {
    const [vocabularies, setVocabularies] = useState([])
    const [formData, setFormData] = useState(initialFormData)
    const [editingId, setEditingId] = useState(null)
    const [message, setMessage] = useState('')
    const [viewMode, setViewMode] = useState('list')
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')

    const loadVocabularies = async () => {
        const response = await fetch(API_URL)
        const data = await response.json()
        setVocabularies(Array.isArray(data) ? data : [])
    }

    useEffect(() => {
        loadVocabularies()
    }, [])

    const filteredItems = vocabularies.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        return [item.word, item.reading, item.meaning].some((value) => String(value || '').toLowerCase().includes(keyword))
    })

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
    const pagedItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((previous) => ({
            ...previous,
            [name]: name === 'jlptLevelID' || name === 'topicID' ? Number(value) : value,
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
        const response = await fetch(`${API_URL}${editingId ? `/${editingId}` : ''}`, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        })

        if (response.ok) {
            setMessage(editingId ? 'Đã cập nhật từ vựng.' : 'Đã thêm từ vựng.')
            resetForm()
            setViewMode('list')
            await loadVocabularies()
        }
    }

    const handleEdit = (item) => {
        setEditingId(item.vocabularyID)
        setFormData({
            word: item.word || '',
            reading: item.reading || '',
            meaning: item.meaning || '',
            example: item.example || '',
            jlptLevelID: item.jlptLevelID || 5,
            topicID: item.topicID || 1,
        })
        setViewMode('form')
    }

    const handleDelete = async (id) => {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        if (response.ok) {
            setMessage('Đã xóa từ vựng.')
            await loadVocabularies()
        }
    }

    return (
        <GenericCrudPanel title="Quản lý từ vựng" description="Thêm, sửa và xóa dữ liệu từ vựng cho hệ thống.">
            {message ? <p className="module-message">{message}</p> : null}
            {viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input name="word" placeholder="Từ vựng" value={formData.word} onChange={handleChange} required />
                        <input name="reading" placeholder="Cách đọc" value={formData.reading} onChange={handleChange} required />
                        <input name="meaning" placeholder="Nghĩa" value={formData.meaning} onChange={handleChange} required />
                        <input name="example" placeholder="Ví dụ" value={formData.example} onChange={handleChange} />
                        <input name="jlptLevelID" type="number" placeholder="JLPT" value={formData.jlptLevelID} onChange={handleChange} />
                        <input name="topicID" type="number" placeholder="Topic" value={formData.topicID} onChange={handleChange} />
                        <div className="form-actions">
                            <button type="submit" className="primary-btn">{editingId ? 'Cập nhật' : 'Thêm mới'}</button>
                            <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Hủy</button>
                        </div>
                    </form>
                </div>
            ) : (
                <div>
                    <div className="toolbar toolbar-between">
                        <input className="search-input" placeholder="Tìm kiếm theo từ, cách đọc, nghĩa" value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }} />
                        <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới</button>
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Từ</th>
                                    <th>Đọc</th>
                                    <th>Nghĩa</th>
                                    <th>JLPT</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="empty-state">Chưa có dữ liệu từ vựng.</td>
                                    </tr>
                                ) : (
                                    pagedItems.map((item) => (
                                        <tr key={item.vocabularyID}>
                                            <td>{item.word}</td>
                                            <td>{item.reading}</td>
                                            <td>{item.meaning}</td>
                                            <td>{item.jlptLevelID}</td>
                                            <td>
                                                <button type="button" className="secondary-btn" onClick={() => handleEdit(item)}>Sửa</button>
                                                <button type="button" className="danger-btn" onClick={() => handleDelete(item.vocabularyID)}>Xóa</button>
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

export default VocabularyManager
