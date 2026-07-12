import { useState, useEffect } from 'react'

function VocabModule({ dataList, loading, searchKeyword, setSearchKeyword }) {
    const [selectedItem, setSelectedItem] = useState(null)
    const [isFlipped, setIsFlipped] = useState(false)
    const [learnedIds, setLearnedIds] = useState([])

    const filteredData = dataList.filter(item => {
        const keyword = searchKeyword.toLowerCase()
        return [item.word, item.reading, item.meaning].some(v => String(v || '').toLowerCase().includes(keyword))
    })

    // Load learned vocabs
    useEffect(() => {
        const vocabHistory = JSON.parse(localStorage.getItem('learned_vocab') || '[]')
        setLearnedIds(vocabHistory)
    }, [])

    useEffect(() => {
        setIsFlipped(false)
    }, [selectedItem])

    const handleSelect = (item) => {
        setSelectedItem(item)
    }

    const toggleLearned = (id) => {
        let updated = [...learnedIds]
        if (updated.includes(id)) {
            updated = updated.filter(item => item !== id)
        } else {
            updated.push(id)
        }
        setLearnedIds(updated)
        localStorage.setItem('learned_vocab', JSON.stringify(updated))
    }

    // Pronounce the word using Web Speech API
    const speakWord = (text, e) => {
        e.stopPropagation() // Prevent flipping card when clicking speaker
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text)
            utterance.lang = 'ja-JP'
            utterance.rate = 0.8 // slightly slower for learners
            window.speechSynthesis.speak(utterance)
        } else {
            alert("Trình duyệt không hỗ trợ phát âm thanh.")
        }
    }

    return (
        <div>
            <div className="layout-grid">
                
                {/* BÊN TRÁI: DANH SÁCH TỪ VỰNG */}
                <div className="list-panel">
                    <div className="search-container">
                        <span className="search-icon-fixed">🔍</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Tra từ vựng, Hiragana, Hán Việt..."
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                        />
                    </div>

                    <div className="list-scroll">
                        {loading && <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)' }} className="animate-pulse">Đang kết nối kho từ vựng...</p>}
                        {!loading && filteredData.length === 0 && (
                            <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)', fontSize: '14px' }}>Không tìm thấy từ vựng nào.</p>
                        )}

                        {filteredData.map((item, idx) => {
                            const id = item.vocabularyID || item.vocabularyId
                            const isSelected = selectedItem?.vocabularyID === id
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
                                            <strong className="jp-text" style={{ color: isSelected ? '#fff' : 'var(--color-text-title)', fontSize: '16px' }}>
                                                {item.word}
                                            </strong>
                                            <span style={{ fontSize: '10px', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--color-primary-light)', padding: '2px 5px', borderRadius: '4px', fontWeight: 'bold' }}>
                                                N{item.jlptLevelID || 5}
                                            </span>
                                        </div>
                                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginTop: '2px' }}>
                                            {item.reading} - {item.meaning}
                                        </span>
                                    </div>
                                    
                                    {/* Tick badge learned */}
                                    {isLearned && (
                                        <span style={{ position: 'absolute', top: '14px', right: '14px', color: 'var(--color-success)', fontWeight: 'bold', fontSize: '14px' }} title="Đã thuộc">
                                            ✅
                                        </span>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* BÊN PHẢI: CHI TIẾT FLASHCARD TƯƠNG TÁC */}
                <div className="detail-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    {selectedItem ? (
                        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                            
                            <div style={{ alignSelf: 'stretch', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '10px' }}>
                                <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                                    Nhấp vào thẻ để xoay lật học nghĩa từ vựng
                                </span>
                                <button 
                                    className="btn btn-secondary"
                                    onClick={() => toggleLearned(selectedItem.vocabularyID || selectedItem.vocabularyId)}
                                    style={{ padding: '6px 12px', fontSize: '12px', borderColor: learnedIds.includes(selectedItem.vocabularyID || selectedItem.vocabularyId) ? 'var(--color-success)' : '' }}
                                >
                                    {learnedIds.includes(selectedItem.vocabularyID || selectedItem.vocabularyId) ? '✓ Đã thuộc từ này' : '👍 Đánh dấu đã thuộc'}
                                </button>
                            </div>

                            {/* 3D Flashcard Container */}
                            <div className="flashcard-wrapper" onClick={() => setIsFlipped(!isFlipped)}>
                                <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
                                    
                                    {/* MẶT TRƯỚC: CHỮ KANJI / TỪ */}
                                    <div className="flashcard-front">
                                        <span style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-primary-light)', letterSpacing: '2px', position: 'absolute', top: '20px' }}>
                                            KHO TỪ VỰNG • JLPT N{selectedItem.jlptLevelID || 5}
                                        </span>
                                        <h1 className="jp-text" style={{ fontSize: '54px', fontWeight: '900', color: '#fff', marginBottom: '10px' }}>
                                            {selectedItem.word}
                                        </h1>
                                        <button 
                                            onClick={(e) => speakWord(selectedItem.word, e)} 
                                            style={{ border: 'none', background: 'rgba(255,255,255,0.08)', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                            title="Phát âm từ này"
                                        >
                                            🔊
                                        </button>
                                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', position: 'absolute', bottom: '20px' }}>
                                            Nhấn thẻ để lật giải nghĩa 🔄
                                        </span>
                                    </div>

                                    {/* MẶT SAU: CÁCH ĐỌC & NGHĨA */}
                                    <div className="flashcard-back">
                                        <span style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-secondary)', letterSpacing: '2px', position: 'absolute', top: '20px' }}>
                                            CÁCH ĐỌC & Ý NGHĨA
                                        </span>
                                        
                                        <h2 className="jp-text" style={{ fontSize: '26px', color: 'var(--color-primary-light)', marginBottom: '4px', fontWeight: '700' }}>
                                            {selectedItem.reading}
                                        </h2>
                                        
                                        <div style={{ background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)', padding: '10px 24px', borderRadius: '10px', fontSize: '16px', color: '#fff', textAlign: 'center', maxWidth: '90%', margin: '10px 0' }}>
                                            🎯 {selectedItem.meaning}
                                        </div>

                                        {selectedItem.example && (
                                            <div style={{ textAlign: 'center', maxWidth: '95%', marginTop: '6px' }}>
                                                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>Ví dụ ngữ cảnh:</span>
                                                <p className="jp-text" style={{ fontSize: '14px', color: 'var(--color-text-light)', marginTop: '2px', fontStyle: 'italic', lineHeight: '1.4' }}>
                                                    {selectedItem.example}
                                                </p>
                                            </div>
                                        )}

                                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', position: 'absolute', bottom: '20px' }}>
                                            Nhấp lại để xem lại chữ viết 🔄
                                        </span>
                                    </div>

                                </div>
                            </div>

                        </div>
                    ) : (
                        <div className="empty-state">
                            <span className="empty-state-icon">📖</span>
                            <h3 style={{ color: 'var(--color-text-title)', fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                                Bộ thẻ thông minh Flashcards
                            </h3>
                            <p style={{ fontSize: '14px', maxWidth: '360px' }}>
                                Chọn một từ vựng ở thanh công cụ bên trái để bắt đầu luyện phản xạ từ, lật nghĩa và nghe âm thanh chuẩn.
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default VocabModule
