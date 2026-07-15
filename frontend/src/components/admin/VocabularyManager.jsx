import { useEffect, useState } from 'react'
import GenericCrudPanel from './GenericCrudPanel'
import * as XLSX from 'xlsx'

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

    // Bulk Add States
    const [bulkData, setBulkData] = useState('')
    const [bulkJlpt, setBulkJlpt] = useState(5)
    const [bulkTopic, setBulkTopic] = useState(1)

    // Filter States
    const [filterLevel, setFilterLevel] = useState('all')
    const [filterTopic, setFilterTopic] = useState('all')

    // Excel States
    const [bulkType, setBulkType] = useState('text') // 'text' or 'excel'
    const [excelFile, setExcelFile] = useState(null)
    const [excelPreview, setExcelPreview] = useState([])
    const [excelItems, setExcelItems] = useState([])

    // Topic States
    const [topics, setTopics] = useState([])

    const loadTopics = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/admin/topics')
            const data = await response.json()
            const normalized = (Array.isArray(data) ? data : []).map(t => ({
                topicID: t.topicID !== undefined ? t.topicID : t.topicId,
                name: t.name,
                jlptLevelID: t.jlptLevelID !== undefined ? t.jlptLevelID : t.jlptLevelId
            }))
            setTopics(normalized)
        } catch (err) {
            console.error('Không thể nạp danh sách chủ đề:', err)
        }
    }

    // Load topics when viewing forms
    useEffect(() => {
        if (viewMode === 'form' || viewMode === 'bulk') {
            loadTopics()
        }
    }, [viewMode])

    // Reset topic filter when level filter changes
    useEffect(() => {
        setFilterTopic('all')
    }, [filterLevel])

    const handleExcelFileChange = (e) => {
        const file = e.target.files[0]
        if (!file) return
        setExcelFile(file)
        setMessage('')
        
        const reader = new FileReader()
        reader.onload = (evt) => {
            try {
                const data = new Uint8Array(evt.target.result)
                const workbook = XLSX.read(data, { type: 'array' })
                const sheetName = workbook.SheetNames[0]
                const worksheet = workbook.Sheets[sheetName]
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
                
                if (jsonData.length <= 1) {
                    setMessage('File Excel không có dữ liệu hoặc chỉ có dòng tiêu đề.')
                    return
                }
                
                const headers = jsonData[0].map(h => String(h || '').trim().toLowerCase())
                
                // Find index of matching headers
                const wordIdx = headers.findIndex(h => h.includes('từ') || h.includes('word'))
                const readingIdx = headers.findIndex(h => h.includes('đọc') || h.includes('reading'))
                const meaningIdx = headers.findIndex(h => h.includes('nghĩa') || h.includes('meaning'))
                const exampleIdx = headers.findIndex(h => h.includes('ví') || h.includes('example'))
                const jlptIdx = headers.findIndex(h => h.includes('cấp') || h.includes('level') || h.includes('jlpt'))
                const topicIdx = headers.findIndex(h => h.includes('chủ') || h.includes('topic'))
                
                const items = []
                const preview = []
                
                for (let i = 1; i < jsonData.length; i++) {
                    const row = jsonData[i]
                    if (!row || row.length === 0) continue
                    if (row.every(c => c === null || c === undefined || String(c).trim() === '')) continue
                    
                    const word = String(row[wordIdx !== -1 ? wordIdx : 0] || '').trim()
                    const reading = String(row[readingIdx !== -1 ? readingIdx : 1] || '').trim()
                    const meaning = String(row[meaningIdx !== -1 ? meaningIdx : 2] || '').trim()
                    const example = String(row[exampleIdx !== -1 ? exampleIdx : 3] || '').trim()
                    
                    let rowJlpt = bulkJlpt
                    const jlptVal = row[jlptIdx !== -1 ? jlptIdx : 4]
                    if (jlptVal !== undefined && jlptVal !== null) {
                        const parsedJlpt = parseInt(String(jlptVal).replace(/\D/g, ''), 10)
                        if (parsedJlpt >= 1 && parsedJlpt <= 5) {
                            rowJlpt = parsedJlpt
                        }
                    }
                    
                    let rowTopic = bulkTopic
                    const topicVal = row[topicIdx !== -1 ? topicIdx : 5]
                    if (topicVal !== undefined && topicVal !== null) {
                        const topicStr = String(topicVal).trim()
                        if (/^\d+$/.test(topicStr)) {
                            rowTopic = parseInt(topicStr, 10)
                        } else if (topicStr !== '') {
                            const found = topics.find(t => t.name.toLowerCase() === topicStr.toLowerCase() && t.jlptLevelID == rowJlpt)
                            if (found) {
                                rowTopic = found.topicID
                            }
                        }
                    }
                    
                    if (!word || !reading || !meaning) continue
                    
                    const item = {
                        word,
                        reading,
                        meaning,
                        example,
                        jlptLevelID: rowJlpt,
                        topicID: rowTopic
                    }
                    items.push(item)
                    if (preview.length < 5) {
                        preview.push(item)
                    }
                }
                
                if (items.length === 0) {
                    setMessage('Không tìm thấy dòng hợp lệ nào trong file (mỗi dòng cần có Từ vựng, Cách đọc, Ý nghĩa).')
                    setExcelItems([])
                    setExcelPreview([])
                } else {
                    setExcelItems(items)
                    setExcelPreview(preview)
                    setMessage(`Đọc thành công ${items.length} từ vựng từ file Excel!`)
                }
            } catch (err) {
                console.error(err)
                setMessage('Đã xảy ra lỗi khi đọc file Excel. Đảm bảo file đúng định dạng.')
            }
        }
        reader.readAsArrayBuffer(file)
    }

    const handleExcelSubmit = async (event) => {
        event.preventDefault()
        setMessage('')
        if (excelItems.length === 0) {
            setMessage('Không có dữ liệu từ Excel để nhập.')
            return
        }
        
        try {
            const response = await fetch('http://localhost:8080/api/admin/vocabularies/bulk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(excelItems),
            })

            if (response.ok) {
                setMessage(`Đã thêm thành công ${excelItems.length} từ vựng từ Excel!`)
                setExcelFile(null)
                setExcelItems([])
                setExcelPreview([])
                setViewMode('list')
                await loadVocabularies()
            } else {
                const errData = await response.json()
                setMessage(`Thêm hàng loạt thất bại: ${errData.message || 'Lỗi không xác định'}`)
            }
        } catch (error) {
            setMessage('Không thể kết nối đến server để nhập hàng loạt.')
        }
    }

    // Sync selected topic for single-item form when level changes
    useEffect(() => {
        const filtered = topics.filter(t => t.jlptLevelID == formData.jlptLevelID)
        if (formData.topicID == 1) return
        
        if (filtered.length > 0) {
            if (!filtered.some(t => t.topicID == formData.topicID)) {
                setFormData(prev => ({ ...prev, topicID: 1 }))
            }
        } else {
            setFormData(prev => ({ ...prev, topicID: 1 }))
        }
    }, [formData.jlptLevelID, topics, formData.topicID])

    // Sync selected topic for bulk form when level changes
    useEffect(() => {
        const filtered = topics.filter(t => t.jlptLevelID == bulkJlpt)
        if (bulkTopic == 1) return
        
        if (filtered.length > 0) {
            if (!filtered.some(t => t.topicID == bulkTopic)) {
                setBulkTopic(1)
            }
        } else {
            setBulkTopic(1)
        }
    }, [bulkJlpt, topics, bulkTopic])

    const handleBulkSubmit = async (event) => {
        event.preventDefault()
        setMessage('')
        if (!bulkData.trim()) {
            setMessage('Vui lòng nhập dữ liệu từ vựng hàng loạt.')
            return
        }

        const lines = bulkData.split('\n')
        const items = []
        for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed) continue
            
            const parts = trimmed.split('|')
            if (parts.length < 3) {
                setMessage('Mỗi dòng phải có ít nhất 3 phần cách nhau bằng dấu | (Từ vựng|Cách đọc|Nghĩa)')
                return
            }

            const [word, reading, meaning, example = ''] = parts.map(p => p.trim())
            items.push({
                word,
                reading,
                meaning,
                example,
                jlptLevelID: bulkJlpt,
                topicID: bulkTopic
            })
        }

        try {
            const response = await fetch('http://localhost:8080/api/admin/vocabularies/bulk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(items),
            })

            if (response.ok) {
                setMessage(`Đã thêm thành công ${items.length} từ vựng!`)
                setBulkData('')
                setViewMode('list')
                await loadVocabularies()
            } else {
                const errData = await response.json()
                setMessage(`Thêm hàng loạt thất bại: ${errData.message || 'Lỗi không xác định'}`)
            }
        } catch (error) {
            setMessage('Không thể kết nối đến server để nhập hàng loạt.')
        }
    }

    const loadVocabularies = async () => {
        const response = await fetch(API_URL)
        const data = await response.json()
        setVocabularies(Array.isArray(data) ? data : [])
    }

    useEffect(() => {
        loadVocabularies()
        loadTopics()
    }, [])

    const filteredItems = vocabularies.filter((item) => {
        const keyword = searchTerm.toLowerCase()
        const matchesKeyword = [item.word, item.reading, item.meaning].some((value) => String(value || '').toLowerCase().includes(keyword))
        
        const matchesLevel = filterLevel === 'all' || item.jlptLevelID === Number(filterLevel)
        
        const activeTopicId = item.topicID !== undefined ? item.topicID : item.topicId
        const matchesTopic = filterTopic === 'all' || activeTopicId === Number(filterTopic)
        
        return matchesKeyword && matchesLevel && matchesTopic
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
        const activeTopicId = item.topicID !== undefined ? item.topicID : item.topicId
        setFormData({
            word: item.word || '',
            reading: item.reading || '',
            meaning: item.meaning || '',
            example: item.example || '',
            jlptLevelID: item.jlptLevelID || 5,
            topicID: activeTopicId || 1,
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
            {viewMode === 'bulk' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { setBulkData(''); setExcelFile(null); setExcelItems([]); setExcelPreview([]); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    
                    <div className="switcher" style={{ marginBottom: '20px', maxWidth: '400px' }}>
                        <button 
                            type="button" 
                            className={`switch-btn ${bulkType === 'text' ? 'active' : ''}`}
                            onClick={() => { setBulkType('text'); setMessage(''); }}
                        >
                            Nhập văn bản (dạng dòng)
                        </button>
                        <button 
                            type="button" 
                            className={`switch-btn ${bulkType === 'excel' ? 'active' : ''}`}
                            onClick={() => { setBulkType('excel'); setMessage(''); }}
                        >
                            Nhập từ Excel / CSV
                        </button>
                    </div>

                    {bulkType === 'text' ? (
                        <form onSubmit={handleBulkSubmit} className="form-grid">
                            <h3 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '18px' }}>Thêm Từ Vựng Hàng Loạt</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: '0 0 16px 0', lineHeight: '1.4' }}>
                                Nhập danh sách từ vựng của bạn dưới đây. Định dạng mỗi dòng:<br />
                                <code>Từ vựng | Cách đọc | Nghĩa | Ví dụ (tùy chọn)</code><br />
                                Ví dụ:<br />
                                <code>食べる | たべる | Ăn | りんご ng を食べる。</code><br />
                                <code>本 | ほん | Sách | 这是本です。</code>
                            </p>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={{ color: 'var(--color-text-light)', fontSize: '13px', fontWeight: 'bold' }}>Cấp độ JLPT áp dụng chung</label>
                                    <select value={bulkJlpt} onChange={(e) => setBulkJlpt(Number(e.target.value))}>
                                        <option value={5}>JLPT N5</option>
                                        <option value={4}>JLPT N4</option>
                                        <option value={3}>JLPT N3</option>
                                        <option value={2}>JLPT N2</option>
                                        <option value={1}>JLPT N1</option>
                                    </select>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={{ color: 'var(--color-text-light)', fontSize: '13px', fontWeight: 'bold' }}>Chủ đề áp dụng chung</label>
                                    <select value={bulkTopic} onChange={(e) => setBulkTopic(Number(e.target.value))} required>
                                        <option value={1}>-- Mặc định (Không chủ đề / ID 1) --</option>
                                        {topics.filter(t => t.jlptLevelID == bulkJlpt).map(t => (
                                            <option key={t.topicID} value={t.topicID}>{t.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <textarea 
                                rows={10} 
                                placeholder="Từ vựng 1|Cách đọc 1|Ý nghĩa 1|Ví dụ 1 (tùy chọn)&#10;Từ vựng 2|Cách đọc 2|Ý nghĩa 2|Ví dụ 2" 
                                value={bulkData} 
                                onChange={(e) => setBulkData(e.target.value)} 
                                required 
                                style={{ fontFamily: 'monospace', height: '180px' }}
                            />

                            <div className="form-actions">
                                <button type="submit" className="primary-btn">Nhập {bulkData.split('\n').filter(l => l.trim()).length} từ vựng</button>
                                <button type="button" className="secondary-btn" onClick={() => { setBulkData(''); setViewMode('list') }}>Hủy</button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleExcelSubmit} className="form-grid">
                            <h3 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '18px' }}>Thêm Từ Vựng từ Excel / CSV</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: '0 0 16px 0', lineHeight: '1.4' }}>
                                Tải lên file Excel (.xlsx, .xls) hoặc CSV. Hệ thống tìm kiếm các cột:<br />
                                <code>Từ vựng (Word), Cách đọc (Reading), Ý nghĩa (Meaning), Ví dụ (Example), Cấp độ (Level), Chủ đề (Topic)</code>.<br />
                                Nếu hàng thiếu Cấp độ hoặc Chủ đề, giá trị mặc định được chọn dưới đây sẽ được sử dụng.
                            </p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={{ color: 'var(--color-text-light)', fontSize: '13px', fontWeight: 'bold' }}>Cấp độ JLPT mặc định</label>
                                    <select value={bulkJlpt} onChange={(e) => setBulkJlpt(Number(e.target.value))}>
                                        <option value={5}>JLPT N5</option>
                                        <option value={4}>JLPT N4</option>
                                        <option value={3}>JLPT N3</option>
                                        <option value={2}>JLPT N2</option>
                                        <option value={1}>JLPT N1</option>
                                    </select>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={{ color: 'var(--color-text-light)', fontSize: '13px', fontWeight: 'bold' }}>Chủ đề mặc định</label>
                                    <select value={bulkTopic} onChange={(e) => setBulkTopic(Number(e.target.value))} required>
                                        <option value={1}>-- Mặc định (Không chủ đề / ID 1) --</option>
                                        {topics.filter(t => t.jlptLevelID == bulkJlpt).map(t => (
                                            <option key={t.topicID} value={t.topicID}>{t.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div 
                                style={{ 
                                    border: '2px dashed var(--color-border)', 
                                    borderRadius: '12px', 
                                    padding: '30px 20px', 
                                    textAlign: 'center', 
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    cursor: 'pointer',
                                    transition: 'border-color 0.2s',
                                    position: 'relative'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-primary-light)'}
                                onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
                            >
                                <input 
                                    type="file" 
                                    accept=".xlsx, .xls, .csv" 
                                    onChange={handleExcelFileChange}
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
                                <div style={{ color: 'var(--color-primary-light)', fontSize: '28px', marginBottom: '8px' }}>📂</div>
                                <div style={{ color: 'var(--color-text-title)', fontWeight: 'bold', fontSize: '14px' }}>
                                    {excelFile ? excelFile.name : 'Chọn file Excel (.xlsx, .xls) hoặc CSV hoặc kéo thả vào đây'}
                                </div>
                                <div style={{ color: 'var(--color-text-muted)', fontSize: '12px', marginTop: '4px' }}>
                                    Hỗ trợ file có chứa dòng tiêu đề ở hàng đầu tiên
                                </div>
                            </div>

                            {excelPreview.length > 0 && (
                                <div style={{ marginTop: '16px', width: '100%' }}>
                                    <h4 style={{ color: 'var(--color-text-title)', marginBottom: '8px', fontSize: '14px' }}>Xem trước dữ liệu đọc được (tối đa 5 dòng đầu):</h4>
                                    <div className="table-wrapper" style={{ margin: '0' }}>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Từ</th>
                                                    <th>Đọc</th>
                                                    <th>Nghĩa</th>
                                                    <th>Ví dụ</th>
                                                    <th>JLPT</th>
                                                    <th>Chủ đề (ID)</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {excelPreview.map((item, idx) => (
                                                    <tr key={idx}>
                                                        <td>{item.word}</td>
                                                        <td>{item.reading}</td>
                                                        <td>{item.meaning}</td>
                                                        <td>{item.example}</td>
                                                        <td>{item.jlptLevelID}</td>
                                                        <td>{item.topicID}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            <div className="form-actions">
                                <button type="submit" className="primary-btn" disabled={excelItems.length === 0}>
                                    Xác nhận nhập {excelItems.length} từ vựng từ Excel
                                </button>
                                <button type="button" className="secondary-btn" onClick={() => { setExcelFile(null); setExcelItems([]); setExcelPreview([]); setViewMode('list') }}>Hủy</button>
                            </div>
                        </form>
                    )}
                </div>
            ) : viewMode === 'form' ? (
                <div>
                    <div className="toolbar">
                        <button type="button" className="secondary-btn" onClick={() => { resetForm(); setViewMode('list') }}>Quay lại danh sách</button>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input name="word" placeholder="Từ vựng" value={formData.word} onChange={handleChange} required />
                        <input name="reading" placeholder="Cách đọc" value={formData.reading} onChange={handleChange} required />
                        <input name="meaning" placeholder="Nghĩa" value={formData.meaning} onChange={handleChange} required />
                        <input name="example" placeholder="Ví dụ" value={formData.example} onChange={handleChange} />
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Cấp độ JLPT</label>
                            <select name="jlptLevelID" value={formData.jlptLevelID} onChange={handleChange} required>
                                <option value={5}>JLPT N5</option>
                                <option value={4}>JLPT N4</option>
                                <option value={3}>JLPT N3</option>
                                <option value={2}>JLPT N2</option>
                                <option value={1}>JLPT N1</option>
                            </select>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Chủ đề từ vựng</label>
                            <select name="topicID" value={formData.topicID} onChange={handleChange} required>
                                <option value={1}>-- Mặc định (Không chủ đề / ID 1) --</option>
                                {topics.filter(t => t.jlptLevelID == formData.jlptLevelID).map(t => (
                                    <option key={t.topicID} value={t.topicID}>{t.name}</option>
                                ))}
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
                            <input className="search-input" placeholder="Tìm kiếm theo từ, cách đọc, nghĩa" value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }} />
                            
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

                            <select 
                                style={{ 
                                    width: '180px', 
                                    padding: '10px 14px', 
                                    border: '1px solid var(--color-border)', 
                                    borderRadius: '10px', 
                                    background: 'var(--color-bg-card)', 
                                    color: 'var(--color-text-title)',
                                    outline: 'none'
                                }} 
                                value={filterTopic} 
                                onChange={(e) => { setFilterTopic(e.target.value); setPage(1); }}
                            >
                                <option value="all">Tất cả chủ đề</option>
                                {topics.filter(t => filterLevel === 'all' || t.jlptLevelID == filterLevel).map(t => (
                                    <option key={t.topicID} value={t.topicID}>{t.name}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="secondary-btn" onClick={() => setViewMode('bulk')}>Thêm hàng loạt</button>
                            <button type="button" className="primary-btn" onClick={openCreateForm}>Thêm mới</button>
                        </div>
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
