import { useState, useEffect, useRef } from 'react'

function KanjiModule({ dataList, loading, searchKeyword, setSearchKeyword, userSrsMap = {}, onAddToSrs, onReviewSrs }) {
    const [selectedItem, setSelectedItem] = useState(null)
    const [learnedIds, setLearnedIds] = useState([])
    const [showGrid, setShowGrid] = useState(true)

    // Canvas drawing state
    const canvasRef = useRef(null)
    const [isDrawing, setIsDrawing] = useState(false)

    const filteredData = dataList.filter(item => {
        const keyword = searchKeyword.toLowerCase()
        return [item.character, item.meaning].some(v => String(v || '').toLowerCase().includes(keyword))
    })

    // Load progress
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId || 'guest'
        const kanjiHistory = JSON.parse(localStorage.getItem(`learned_kanji_${userId}`) || '[]')
        setLearnedIds(kanjiHistory)
    }, [])

    // Draw background grid lines on canvas when selected item or showGrid changes
    useEffect(() => {
        if (selectedItem) {
            clearCanvas()
        }
    }, [selectedItem, showGrid])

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
        localStorage.setItem(`learned_kanji_${userId}`, JSON.stringify(updated))
    }

    // Canvas Logic
    const startDrawing = (e) => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const rect = canvas.getBoundingClientRect()
        
        // Suppress scrolling on touch devices when drawing
        if (e.cancelable) e.preventDefault()
        
        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY
        const x = clientX - rect.left
        const y = clientY - rect.top

        ctx.beginPath()
        ctx.moveTo(x, y)
        setIsDrawing(true)
    }

    const draw = (e) => {
        if (!isDrawing) return
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const rect = canvas.getBoundingClientRect()

        if (e.cancelable) e.preventDefault()

        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY
        const x = clientX - rect.left
        const y = clientY - rect.top

        ctx.lineTo(x, y)
        ctx.strokeStyle = '#06b6d4' // Glowing Cyan brush
        ctx.lineWidth = 4
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.stroke()
    }

    const stopDrawing = () => {
        setIsDrawing(false)
    }

    const clearCanvas = () => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        // Draw workbook grid if active
        if (showGrid) {
            ctx.strokeStyle = '#223049' // grid line color matching border
            ctx.lineWidth = 1
            ctx.setLineDash([4, 4]) // dashed lines
            
            // Vertical center line
            ctx.beginPath()
            ctx.moveTo(canvas.width / 2, 0)
            ctx.lineTo(canvas.width / 2, canvas.height)
            ctx.stroke()
            
            // Horizontal center line
            ctx.beginPath()
            ctx.moveTo(0, canvas.height / 2)
            ctx.lineTo(canvas.width, canvas.height / 2)
            ctx.stroke()
            
            // Reset line dash
            ctx.setLineDash([])
        }
    }

    return (
        <div>
            <div className="layout-grid">
                
                {/* BÊN TRÁI: GRID KANJI */}
                <div className="list-panel">
                    <div className="search-container">
                        <span className="search-icon-fixed">🔍</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Tra Kanji, Hán Việt nghĩa..."
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                        />
                    </div>

                    <div className="list-scroll" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', alignContent: 'flex-start' }}>
                        {loading && <p style={{ gridColumn: 'span 4', textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)' }} className="animate-pulse">Đang tải chữ Kanji...</p>}
                        {!loading && filteredData.length === 0 && (
                            <p style={{ gridColumn: 'span 4', textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)', fontSize: '13px' }}>Không có Kanji phù hợp.</p>
                        )}

                        {filteredData.map((item, idx) => {
                            const id = item.kanjiID || item.kanjiId
                            const isSelected = selectedItem?.kanjiID === id
                            const isLearned = learnedIds.includes(id)

                            return (
                                <div
                                    key={idx}
                                    onClick={() => handleSelect(item)}
                                    className="jp-text"
                                    style={{
                                        aspectRatio: '1',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '10px',
                                        border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                                        background: isSelected ? 'rgba(99,102,241,0.2)' : isLearned ? 'rgba(16,185,129,0.06)' : 'rgba(21, 27, 44, 0.5)',
                                        cursor: 'pointer',
                                        transition: 'all 0.15s ease',
                                        position: 'relative'
                                    }}
                                >
                                    <span style={{ fontSize: '22px', fontWeight: 'bold', color: isSelected ? '#fff' : 'var(--color-text-title)' }}>
                                        {item.character}
                                    </span>
                                    <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                                        {item.meaning}
                                    </span>
                                    {isLearned && (
                                        <span style={{ position: 'absolute', top: '2px', right: '3px', fontSize: '9px' }}>
                                            ✅
                                        </span>
                                    )}
                                    {userSrsMap[id] && (
                                        <span style={{ position: 'absolute', top: '2px', left: '3px', fontSize: '9px' }} title="Đang học theo Spaced Repetition">
                                            🔁
                                        </span>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* BÊN PHẢI: CHI TIẾT TỰ HỌC VÀ DRAWING CANVAS */}
                <div className="detail-panel">
                    {selectedItem ? (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px' }}>
                            
                            {/* CỘT TRÁI CHI TIẾT KANJI */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <span style={{ fontSize: '12px', background: 'var(--color-accent)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold', marginRight: '8px' }}>
                                            JLPT N{selectedItem.jlptLevelID || 5}
                                        </span>
                                        <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Chữ Hán tự Kanji</span>
                                    </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <button 
                                        className="btn btn-secondary"
                                        onClick={() => toggleLearned(selectedItem.kanjiID || selectedItem.kanjiId)}
                                        style={{ padding: '6px 12px', fontSize: '12px', borderColor: learnedIds.includes(selectedItem.kanjiID || selectedItem.kanjiId) ? 'var(--color-success)' : '' }}
                                    >
                                        {learnedIds.includes(selectedItem.kanjiID || selectedItem.kanjiId) ? '✓ Đã thuộc' : '👍 Đã thuộc'}
                                    </button>

                                    {userSrsMap[selectedItem.kanjiID || selectedItem.kanjiId] ? (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--color-secondary)', border: '1px solid rgba(6, 182, 212, 0.2)', padding: '6px 12px', borderRadius: '8px', fontWeight: '600' }}>
                                            🔁 SRS ({userSrsMap[selectedItem.kanjiID || selectedItem.kanjiId].intervalDays} ngày)
                                        </span>
                                    ) : (
                                        <button 
                                            className="btn btn-primary"
                                            onClick={() => onAddToSrs('KANJI', selectedItem.kanjiID || selectedItem.kanjiId)}
                                            style={{ padding: '6px 12px', fontSize: '12px' }}
                                        >
                                            📥 Luyện SRS
                                        </button>
                                    )}
                                </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    {/* Chữ Kanji lớn */}
                                    <div className="jp-text" style={{ fontSize: '84px', fontWeight: '900', color: '#fff', background: '#121824', width: '130px', height: '130px', borderRadius: '14px', border: '1px solid var(--color-border)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                        {selectedItem.character}
                                    </div>
                                    <div>
                                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Âm Hán Việt</span>
                                        <h2 style={{ color: 'var(--color-primary-light)', fontSize: '26px', margin: 0, fontWeight: '800' }}>
                                            {selectedItem.meaning}
                                        </h2>
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '4px' }}>
                                            Bộ thủ nét vẽ: <strong>{selectedItem.radical}</strong> • Số nét: <strong>{selectedItem.strokeCount} nét</strong>
                                        </p>
                                    </div>
                                </div>

                                {/* Bảng tra Onyomi và Kunyomi */}
                                <div style={{ background: '#121824', padding: '16px', borderRadius: '10px', border: '1px solid var(--color-border)' }}>
                                    <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '10px', marginBottom: '10px' }}>
                                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>Âm On (Onyomi - Chữ Hán cổ)</span>
                                        <p className="jp-text" style={{ fontSize: '18px', color: '#fff', marginTop: '2px', fontWeight: '600' }}>
                                            {selectedItem.onyomi || '—'}
                                        </p>
                                    </div>

                                    <div>
                                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>Âm Kun (Kunyomi - Nhật cổ)</span>
                                        <p className="jp-text" style={{ fontSize: '18px', color: '#fff', marginTop: '2px', fontWeight: '600' }}>
                                            {selectedItem.kunyomi || '—'}
                                        </p>
                                    </div>
                                </div>

                                {userSrsMap[selectedItem.kanjiID || selectedItem.kanjiId] && (() => {
                                    const srsRecord = userSrsMap[selectedItem.kanjiID || selectedItem.kanjiId];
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

                            {/* CỘT PHẢI BẢNG VẼ TẬP VIẾT NÉT KANJI */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                    <strong style={{ color: 'var(--color-text-title)', fontSize: '13px' }}>✍️ Luyện viết tay Kanji:</strong>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
                                        <input 
                                            type="checkbox" 
                                            checked={showGrid} 
                                            onChange={() => setShowGrid(!showGrid)} 
                                            style={{ cursor: 'pointer' }}
                                        />
                                        Hiện ô căn nét
                                    </label>
                                </div>

                                <div className="canvas-container">
                                    <canvas
                                        ref={canvasRef}
                                        width={320}
                                        height={320}
                                        className="kanji-canvas"
                                        onMouseDown={startDrawing}
                                        onMouseMove={draw}
                                        onMouseUp={stopDrawing}
                                        onMouseLeave={stopDrawing}
                                        onTouchStart={startDrawing}
                                        onTouchMove={draw}
                                        onTouchEnd={stopDrawing}
                                    />
                                </div>

                                <div className="canvas-controls">
                                    <button 
                                        className="btn btn-secondary" 
                                        onClick={clearCanvas}
                                        style={{ padding: '6px 16px', fontSize: '12px', borderRadius: '8px' }}
                                    >
                                        🧹 Xóa bảng viết
                                    </button>
                                </div>
                            </div>

                        </div>
                    ) : (
                        <div className="empty-state">
                            <span className="empty-state-icon">⛩️</span>
                            <h3 style={{ color: 'var(--color-text-title)', fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                                Thư viện chữ Hán tự Kanji
                            </h3>
                            <p style={{ fontSize: '14px', maxWidth: '360px' }}>
                                Chọn một chữ Kanji ở lưới bên trái để học cách phát âm âm On, âm Kun, nhận diện bộ thủ và tập vẽ nét chữ trực tiếp bằng bảng vẽ tương tác.
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default KanjiModule
