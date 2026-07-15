import { useState, useEffect } from 'react'

function GrammarModule({ dataList, loading, searchKeyword, setSearchKeyword, userSrsMap = {}, onAddToSrs, onReviewSrs }) {
    const [selectedItem, setSelectedItem] = useState(null)
    const [learnedIds, setLearnedIds] = useState([])

    const filteredData = dataList.filter(item => {
        const keyword = searchKeyword.toLowerCase()
        return [item.pattern, item.meaning].some(v => String(v || '').toLowerCase().includes(keyword))
    })

    // Load progress
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId || 'guest'
        const grammarHistory = JSON.parse(localStorage.getItem(`learned_grammar_${userId}`) || '[]')
        setLearnedIds(grammarHistory)
    }, [])

    const handleSelect = (item) => {
        setSelectedItem(item)
    }

    const toggleLearned = (id) => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId || 'guest'
        let updated = [...learnedIds]
        if (updated.includes(id)) {
            updated = updated.filter(item => item !== id)
        } else {
            updated.push(id)
        }
        setLearnedIds(updated)
        localStorage.setItem(`learned_grammar_${userId}`, JSON.stringify(updated))
    }

    // Function to highlight grammar patterns in sentences
    const highlightPattern = (text, pattern) => {
        if (!text || !pattern) return text
        // Escape pattern regex special characters
        const safePattern = pattern.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')
        const regex = new RegExp(`(${safePattern})`, 'gi')
        const parts = text.split(regex)
        
        return parts.map((part, index) => 
            regex.test(part) ? (
                <strong key={index} style={{ color: 'var(--color-primary-light)', borderBottom: '2px solid var(--color-primary-light)', paddingBottom: '1px' }}>{part}</strong>
            ) : part
        )
    }

    return (
        <div>
            <div className="layout-grid">
                
                {/* BÊN TRÁI: DANH SÁCH MẪU NGỮ PHÁP */}
                <div className="list-panel">
                    <div className="search-container">
                        <span className="search-icon-fixed">🔍</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Tra cấu trúc ngữ pháp..."
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                        />
                    </div>

                    <div className="list-scroll">
                        {loading && <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)' }} className="animate-pulse">Đang tải ngữ pháp...</p>}
                        {!loading && filteredData.length === 0 && (
                            <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)', fontSize: '14px' }}>Không tìm thấy mẫu câu nào.</p>
                        )}

                        {filteredData.map((item, idx) => {
                            const id = item.grammarID || item.grammarId
                            const isSelected = selectedItem?.grammarID === id
                            const isLearned = learnedIds.includes(id)

                            return (
                                <div
                                    key={idx}
                                    onClick={() => handleSelect(item)}
                                    className={`item-card ${isSelected ? 'active' : ''}`}
                                    style={{ position: 'relative' }}
                                >
                                    <div style={{ paddingRight: '24px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <strong style={{ color: isSelected ? '#fff' : 'var(--color-text-title)', fontSize: '15px' }}>
                                                {item.pattern}
                                            </strong>
                                            <span style={{ fontSize: '10px', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--color-primary-light)', padding: '2px 5px', borderRadius: '4px', fontWeight: 'bold' }}>
                                                N{item.jlptLevelID || 5}
                                            </span>
                                            {userSrsMap[id] && (
                                                <span style={{ fontSize: '10px', background: 'rgba(6, 182, 212, 0.2)', color: 'var(--color-secondary)', padding: '2px 5px', borderRadius: '4px', fontWeight: 'bold' }} title="Đang học theo Spaced Repetition">
                                                    🔁 SRS
                                                </span>
                                            )}
                                        </div>
                                        <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {item.meaning}
                                        </p>
                                    </div>

                                    {isLearned && (
                                        <span style={{ position: 'absolute', top: '14px', right: '14px', color: 'var(--color-success)', fontWeight: 'bold', fontSize: '14px' }} title="Đã học">
                                            ✅
                                        </span>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* BÊN PHẢI: CHI TIẾT NGỮ PHÁP */}
                <div className="detail-panel">
                    {selectedItem ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                                <div>
                                    <span style={{ fontSize: '12px', background: 'var(--color-primary)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold', marginRight: '8px' }}>
                                        JLPT N{selectedItem.jlptLevelID || 5}
                                    </span>
                                    <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Cấu trúc câu & Cú pháp</span>
                                </div>
                                
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button 
                                        className="btn btn-secondary"
                                        onClick={() => toggleLearned(selectedItem.grammarID || selectedItem.grammarId)}
                                        style={{ padding: '6px 12px', fontSize: '12px', borderColor: learnedIds.includes(selectedItem.grammarID || selectedItem.grammarId) ? 'var(--color-success)' : '' }}
                                    >
                                        {learnedIds.includes(selectedItem.grammarID || selectedItem.grammarId) ? '✓ Đã học' : '👍 Đã học'}
                                    </button>

                                    {userSrsMap[selectedItem.grammarID || selectedItem.grammarId] ? (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--color-secondary)', border: '1px solid rgba(6, 182, 212, 0.2)', padding: '6px 12px', borderRadius: '8px', fontWeight: '600' }}>
                                            🔁 SRS ({userSrsMap[selectedItem.grammarID || selectedItem.grammarId].intervalDays} ngày)
                                        </span>
                                    ) : (
                                        <button 
                                            className="btn btn-primary"
                                            onClick={() => onAddToSrs('GRAMMAR', selectedItem.grammarID || selectedItem.grammarId)}
                                            style={{ padding: '6px 12px', fontSize: '12px' }}
                                        >
                                            📥 Luyện SRS
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Cấu trúc lớn */}
                            <div>
                                <span style={{ color: 'var(--color-text-muted)', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Mẫu câu</span>
                                <h1 className="jp-text" style={{ color: '#fff', fontSize: '28px', marginTop: '2px', fontWeight: '800' }}>
                                    {selectedItem.pattern}
                                </h1>
                                <p style={{ color: 'var(--color-secondary)', fontSize: '16px', fontWeight: '600', marginTop: '4px' }}>
                                    Ý nghĩa: {selectedItem.meaning}
                                </p>
                            </div>

                            {/* Khối giải thích chi tiết */}
                            <div style={{ background: '#121824', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px', lineHeight: '1.7' }}>
                                <strong style={{ color: 'var(--color-text-title)', fontSize: '14px', display: 'block', marginBottom: '6px' }}>
                                    💡 Giải thích cách sử dụng:
                                </strong>
                                <p style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                                    {selectedItem.explanation || "Chưa cập nhật chi tiết cách liên kết ngữ pháp."}
                                </p>
                            </div>

                            {/* Ví dụ văn cảnh */}
                            <div style={{ background: 'rgba(21, 27, 44, 0.5)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px' }}>
                                <strong style={{ color: 'var(--color-text-title)', fontSize: '14px', display: 'block', marginBottom: '12px' }}>
                                    📚 Ví dụ minh họa (例文):
                                </strong>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                    {selectedItem.example ? (
                                        // Tách ví dụ theo từng dòng
                                        selectedItem.example.split('\n').filter(Boolean).map((ex, idx) => {
                                            // Kiểm tra xem dòng có bản dịch vi không (ví dụ ngăn cách bằng kí tự '-' hoặc dịch ở dưới)
                                            return (
                                                <div key={idx} style={{ borderBottom: '1px solid rgba(34, 48, 73, 0.4)', paddingBottom: '10px' }} className="jp-text">
                                                    <p style={{ fontSize: '16px', color: '#fff', lineHeight: '1.5' }}>
                                                        {highlightPattern(ex, selectedItem.pattern)}
                                                    </p>
                                                </div>
                                            )
                                        })
                                    ) : (
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Không có ví dụ mẫu nào được cập nhật.</p>
                                    )}
                                </div>
                            </div>

                            {userSrsMap[selectedItem.grammarID || selectedItem.grammarId] && (() => {
                                const srsRecord = userSrsMap[selectedItem.grammarID || selectedItem.grammarId];
                                return (
                                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '16px', width: '100%' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                            <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--color-secondary)' }}>🔁 Trạng thái ôn tập SRS</span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                                                Dãn cách: {srsRecord.intervalDays} ngày • Lượt: {srsRecord.repetitions}
                                            </span>
                                        </div>
                                        
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                                            <button 
                                                className="btn" 
                                                onClick={(e) => { e.stopPropagation(); onReviewSrs(srsRecord.srsID, 1); }}
                                                style={{ background: '#f43f5e', color: '#fff', fontSize: '11px', padding: '8px 4px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                                            >
                                                <strong>Lại</strong>
                                                <span style={{ fontSize: '9px', opacity: 0.8 }}>Quên</span>
                                            </button>
                                            <button 
                                                className="btn" 
                                                onClick={(e) => { e.stopPropagation(); onReviewSrs(srsRecord.srsID, 3); }}
                                                style={{ background: '#f59e0b', color: '#fff', fontSize: '11px', padding: '8px 4px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                                            >
                                                <strong>Khó</strong>
                                                <span style={{ fontSize: '9px', opacity: 0.8 }}>Xem lại</span>
                                            </button>
                                            <button 
                                                className="btn" 
                                                onClick={(e) => { e.stopPropagation(); onReviewSrs(srsRecord.srsID, 4); }}
                                                style={{ background: '#6366f1', color: '#fff', fontSize: '11px', padding: '8px 4px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                                            >
                                                <strong>Tốt</strong>
                                                <span style={{ fontSize: '9px', opacity: 0.8 }}>Bình thường</span>
                                            </button>
                                            <button 
                                                className="btn" 
                                                onClick={(e) => { e.stopPropagation(); onReviewSrs(srsRecord.srsID, 5); }}
                                                style={{ background: '#10b981', color: '#fff', fontSize: '11px', padding: '8px 4px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                                            >
                                                <strong>Dễ</strong>
                                                <span style={{ fontSize: '9px', opacity: 0.8 }}>Nhớ ngay</span>
                                            </button>
                                        </div>
                                    </div>
                                );
                            })()}

                        </div>
                    ) : (
                        <div className="empty-state">
                            <span className="empty-state-icon">📐</span>
                            <h3 style={{ color: 'var(--color-text-title)', fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                                Bài học ngữ pháp tiếng Nhật
                            </h3>
                            <p style={{ fontSize: '14px', maxWidth: '360px' }}>
                                Chọn một cấu trúc ngữ pháp ở cột bên trái để phân tích ý nghĩa cấu trúc, quy tắc liên kết và phân tích câu ví dụ thực tế.
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default GrammarModule
