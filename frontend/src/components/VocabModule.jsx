import { useState, useEffect } from 'react'

function VocabModule({ dataList, topicsList = [], loading, searchKeyword, setSearchKeyword, userSrsMap = {}, onAddToSrs, onReviewSrs }) {
    const [selectedItem, setSelectedItem] = useState(null)
    const [isFlipped, setIsFlipped] = useState(false)
    const [learnedIds, setLearnedIds] = useState([])
    const [selectedTopic, setSelectedTopic] = useState('all')

    // Reset topic when dataList changes (e.g. changing level)
    useEffect(() => {
        setSelectedTopic('all')
    }, [dataList])

    // Get distinct topic IDs
    const topicIds = topicsList.length > 0 
        ? topicsList.map(t => t.topicID !== undefined ? t.topicID : t.topicId) 
        : [...new Set(dataList.map(item => item.topicID !== undefined ? item.topicID : item.topicId || 1))].sort((a, b) => a - b)

    const getTopicName = (topicId) => {
        const t = topicsList.find(x => (x.topicID !== undefined ? x.topicID : x.topicId) == topicId)
        return t ? t.name : `Chủ đề ${topicId}`
    }

    const filteredData = dataList.filter(item => {
        const keyword = searchKeyword.toLowerCase()
        const matchesSearch = [item.word, item.reading, item.meaning].some(v => String(v || '').toLowerCase().includes(keyword))
        
        const itemTopic = item.topicID !== undefined ? item.topicID : item.topicId
        const matchesTopic = selectedTopic === 'all' || String(itemTopic || 1) == String(selectedTopic)
        return matchesSearch && matchesTopic
    })

    // Load learned vocabs
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId || 'guest'
        const vocabHistory = JSON.parse(localStorage.getItem(`learned_vocab_${userId}`) || '[]')
        setLearnedIds(vocabHistory)
    }, [])

    useEffect(() => {
        setIsFlipped(false)
    }, [selectedItem])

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
            if (onAddToSrs && !userSrsMap[id]) {
                onAddToSrs('VOCABULARY', id)
            }
        }
        setLearnedIds(updated)
        localStorage.setItem(`learned_vocab_${userId}`, JSON.stringify(updated))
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

                    {/* Danh sách chủ đề */}
                    {topicIds.length > 0 && (
                        <div className="topic-selector" style={{ display: 'flex', gap: '8px', marginBottom: '14px', overflowX: 'auto', paddingBottom: '8px', scrollbarWidth: 'none' }}>
                            <button 
                                className={`tab-btn ${selectedTopic === 'all' ? 'active' : ''}`} 
                                onClick={() => setSelectedTopic('all')}
                                style={{ padding: '6px 12px', fontSize: '12px', whiteSpace: 'nowrap', borderRadius: '20px' }}
                            >
                                🌐 Tất cả chủ đề
                            </button>
                            {topicIds.map(topicId => (
                                <button
                                    key={topicId}
                                    className={`tab-btn ${selectedTopic === topicId ? 'active' : ''}`}
                                    onClick={() => setSelectedTopic(topicId)}
                                    style={{ padding: '6px 12px', fontSize: '12px', whiteSpace: 'nowrap', borderRadius: '20px' }}
                                >
                                    📁 {getTopicName(topicId)}
                                </button>
                            ))}
                        </div>
                    )}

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
                                            {userSrsMap[id] && (
                                                <span style={{ fontSize: '10px', background: 'rgba(6, 182, 212, 0.2)', color: 'var(--color-secondary)', padding: '2px 5px', borderRadius: '4px', fontWeight: 'bold' }} title="Đang học theo Spaced Repetition">
                                                    🔁 SRS
                                                </span>
                                            )}
                                        </div>
                                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginTop: '2px' }}>
                                            {item.reading} - {item.meaning}
                                        </span>
                                    </div>
                                    
                                    {/* Tick badge learned */}
                                    {/* Tick badge learned */}
                                    <span 
                                        onClick={(e) => { e.stopPropagation(); toggleLearned(id); }}
                                        style={{ 
                                            position: 'absolute', 
                                            top: '14px', 
                                            right: '14px', 
                                            color: isLearned ? 'var(--color-success)' : 'var(--color-text-muted)', 
                                            opacity: isLearned ? 1 : 0.2,
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            transition: 'opacity 0.25s',
                                            padding: '4px',
                                            zIndex: 2
                                        }} 
                                        title={isLearned ? "Đã thuộc (Nhấp để hủy đánh dấu)" : "Chưa thuộc (Nhấp để đánh dấu đã thuộc và tự động đưa vào ôn SRS)"}
                                    >
                                        ✅
                                    </span>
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
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button 
                                        className="btn btn-secondary"
                                        onClick={() => toggleLearned(selectedItem.vocabularyID || selectedItem.vocabularyId)}
                                        style={{ padding: '6px 12px', fontSize: '12px', borderColor: learnedIds.includes(selectedItem.vocabularyID || selectedItem.vocabularyId) ? 'var(--color-success)' : '' }}
                                    >
                                        {learnedIds.includes(selectedItem.vocabularyID || selectedItem.vocabularyId) ? '✓ Đã thuộc' : '👍 Đã thuộc'}
                                    </button>

                                    {userSrsMap[selectedItem.vocabularyID || selectedItem.vocabularyId] ? (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--color-secondary)', border: '1px solid rgba(6, 182, 212, 0.2)', padding: '6px 12px', borderRadius: '8px', fontWeight: '600' }}>
                                            🔁 Đang ôn SRS ({userSrsMap[selectedItem.vocabularyID || selectedItem.vocabularyId].intervalDays} ngày)
                                        </span>
                                    ) : (
                                        <button 
                                            className="btn btn-primary"
                                            onClick={() => onAddToSrs('VOCABULARY', selectedItem.vocabularyID || selectedItem.vocabularyId)}
                                            style={{ padding: '6px 12px', fontSize: '12px' }}
                                        >
                                            📥 Luyện SRS
                                        </button>
                                    )}
                                </div>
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

                            {userSrsMap[selectedItem.vocabularyID || selectedItem.vocabularyId] && (() => {
                                const srsRecord = userSrsMap[selectedItem.vocabularyID || selectedItem.vocabularyId];
                                return (
                                    <div style={{ marginTop: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '16px', width: '100%', maxWidth: '400px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                            <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--color-secondary)' }}>🔁 Trạng thái ôn tập SRS</span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                                                Dãn cách: {srsRecord.intervalDays} ngày • Lượt: {srsRecord.repetitions}
                                            </span>
                                        </div>
                                        
                                        <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '10px', textAlign: 'center' }}>
                                            Đánh giá nhanh mức độ ghi nhớ để cập nhật lịch ôn:
                                        </p>
                                        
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
