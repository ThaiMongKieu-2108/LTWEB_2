import { useState } from 'react'

function ReadingModule({ 
    dataList, 
    vocabList = [], 
    kanjiList = [], 
    grammarList = [], 
    loading, 
    searchKeyword, 
    setSearchKeyword 
}) {
    const [selectedItem, setSelectedItem] = useState(null)
    const [fontSize, setFontSize] = useState(16) // default font size in pixels
    const [serifMode, setSerifMode] = useState(false) // Toggle serif/sans-serif font for reading Japanese
    const [focusMode, setFocusMode] = useState(false) // Hide left sidebar for distraction-free reading

    const filteredData = dataList.filter(item => 
        String(item.title || '').toLowerCase().includes(searchKeyword.toLowerCase())
    )

    const handleSelect = (item) => {
        setSelectedItem(item)
    }

    // Highlighting dictionary tokens on hover
    const renderInteractiveText = (text, vList, kList, gList) => {
        if (!text) return "";
        
        // Build map of keywords
        const keywordMap = {};
        
        vList.forEach(v => {
            if (v.word && v.word.length > 1) {
                keywordMap[v.word] = {
                    type: 'Từ vựng',
                    word: v.word,
                    reading: v.reading,
                    meaning: v.meaning,
                    extra: v.example ? `Ví dụ: ${v.example}` : ''
                };
            }
        });

        kList.forEach(k => {
            if (k.character) {
                keywordMap[k.character] = {
                    type: 'Chữ Kanji',
                    word: k.character,
                    reading: `On: ${k.onyomi || '—'} | Kun: ${k.kunyomi || '—'}`,
                    meaning: `Hán Việt: ${k.meaning}`,
                    extra: `Bộ thủ: ${k.radical} | Số nét: ${k.strokeCount}`
                };
            }
        });

        gList.forEach(g => {
            if (g.pattern && g.pattern.length > 1) {
                keywordMap[g.pattern] = {
                    type: 'Ngữ pháp',
                    word: g.pattern,
                    reading: '',
                    meaning: g.meaning,
                    extra: g.explanation ? `Giải thích: ${g.explanation}` : ''
                };
            }
        });

        const keys = Object.keys(keywordMap).sort((a, b) => b.length - a.length);
        if (keys.length === 0) return text;

        // Escape regex characters
        const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const escapedKeys = keys.map(escapeRegExp);
        
        // Create regex matching any key
        const regex = new RegExp(`(${escapedKeys.join('|')})`, 'g');
        const parts = text.split(regex);

        return parts.map((part, index) => {
            const match = keywordMap[part];
            if (match) {
                return (
                    <span 
                        key={index} 
                        className="interactive-word"
                        style={{ 
                            borderBottom: '2px dashed var(--color-secondary)', 
                            cursor: 'help',
                            color: 'var(--color-secondary)',
                            fontWeight: '600'
                        }}
                    >
                        {part}
                        {/* Tooltip Popup */}
                        <span className="word-tooltip">
                            <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--color-primary-light)', fontWeight: 'bold', display: 'block', marginBottom: '2px' }}>
                                {match.type}
                            </span>
                            <strong style={{ fontSize: '16px', color: '#fff', display: 'block', marginBottom: '2px' }}>{match.word}</strong>
                            {match.reading && <span style={{ fontSize: '12px', color: 'var(--color-text-light)', display: 'block', margin: '2px 0' }}>{match.reading}</span>}
                            <span style={{ fontSize: '13px', color: 'var(--color-success)', display: 'block', margin: '4px 0', fontWeight: 'bold' }}>🎯 {match.meaning}</span>
                            {match.extra && <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', borderTop: '1px solid var(--color-border)', paddingTop: '4px', marginTop: '6px', lineHeight: '1.3' }}>{match.extra}</span>}
                        </span>
                    </span>
                );
            }
            return part;
        });
    };

    return (
        <div>
            <div className="layout-grid" style={{ gridTemplateColumns: focusMode && selectedItem ? '1fr' : '380px 1fr' }}>
                
                {/* BÊN TRÁI: DANH SÁCH BÀI ĐỌC (Ẩn đi nếu bật Focus Mode) */}
                {!(focusMode && selectedItem) && (
                    <div className="list-panel">
                        <div className="search-container">
                            <span className="search-icon-fixed">🔍</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Tìm kiếm bài đọc..."
                                value={searchKeyword}
                                onChange={(e) => setSearchKeyword(e.target.value)}
                            />
                        </div>

                        <div className="list-scroll">
                            {loading && <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)' }} className="animate-pulse">Đang tải bài đọc...</p>}
                            {!loading && filteredData.length === 0 && (
                                <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)', fontSize: '14px' }}>Không tìm thấy bài đọc nào.</p>
                            )}

                            {filteredData.map((item, idx) => {
                                const isSelected = selectedItem?.readingId === item.readingId
                                return (
                                    <div
                                        key={idx}
                                        onClick={() => handleSelect(item)}
                                        className={`item-card ${isSelected ? 'active' : ''}`}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                                            <strong style={{ color: isSelected ? '#fff' : 'var(--color-text-title)', fontSize: '14px', lineHeight: '1.4' }}>
                                                {item.title}
                                            </strong>
                                            <span style={{ fontSize: '10px', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--color-primary-light)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>
                                                N{item.levelId || 5}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* BÊN PHẢI: KHÔNG GIAN BÀI ĐỌC CHI TIẾT */}
                <div className="detail-panel">
                    {selectedItem ? (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
                            
                            {/* Thanh công cụ bài đọc */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '14px', flexWrap: 'wrap', gap: '12px' }}>
                                <div>
                                    <span style={{ fontSize: '12px', background: 'var(--color-primary)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold', marginRight: '8px' }}>
                                        JLPT N{selectedItem.levelId || 5}
                                    </span>
                                    <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Luyện Đọc hiểu</span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    {/* Cỡ chữ */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--color-bg-card-hover)', borderRadius: '8px', padding: '2px 8px', border: '1px solid var(--color-border)' }}>
                                        <button 
                                            onClick={() => setFontSize(prev => Math.max(12, prev - 2))} 
                                            style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px', fontWeight: 'bold' }}
                                            title="Thu nhỏ chữ"
                                        >A-</button>
                                        <span style={{ fontSize: '12px', color: 'var(--color-text-light)', minWidth: '42px', textAlign: 'center' }}>{fontSize}px</span>
                                        <button 
                                            onClick={() => setFontSize(prev => Math.min(28, prev + 2))} 
                                            style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px', fontWeight: 'bold' }}
                                            title="Phóng to chữ"
                                        >A+</button>
                                    </div>

                                    {/* Font Serif (Mincho) / Sans (Gothic) */}
                                    <button
                                        onClick={() => setSerifMode(prev => !prev)}
                                        className="btn btn-secondary"
                                        style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px' }}
                                    >
                                        {serifMode ? 'Chữ Gothic' : 'Chữ Mincho (Serif)'}
                                    </button>

                                    {/* Chế độ tập trung */}
                                    <button
                                        onClick={() => setFocusMode(prev => !prev)}
                                        className="btn btn-secondary"
                                        style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px', backgroundColor: focusMode ? 'rgba(6, 182, 212, 0.2)' : '' }}
                                    >
                                        {focusMode ? '🔎 Xem tất cả' : '👁️ Đọc tập trung'}
                                    </button>
                                </div>
                            </div>

                            {/* Tiêu đề bài đọc */}
                            <h2 style={{ color: 'var(--color-text-title)', fontSize: '22px', fontWeight: '800', marginTop: '4px' }}>
                                {selectedItem.title}
                            </h2>

                            {/* Vùng văn bản bài đọc */}
                            <div 
                                className="jp-text"
                                style={{ 
                                    fontSize: `${fontSize}px`, 
                                    lineHeight: '2.1', 
                                    color: '#e2e8f0', 
                                    backgroundColor: '#121824', 
                                    padding: '30px', 
                                    borderRadius: '12px', 
                                    border: '1px solid var(--color-border)', 
                                    whiteSpace: 'pre-wrap',
                                    fontFamily: serifMode ? '"Shippori Mincho", "Noto Serif JP", serif' : 'var(--font-japanese)',
                                    letterSpacing: '0.06em',
                                    flex: 1
                                }}
                            >
                                {renderInteractiveText(selectedItem.content, vocabList, kanjiList, grammarList)}
                            </div>

                            {/* Ghi chú gợi ý làm bài */}
                            <div style={{ padding: '16px', background: 'rgba(99, 102, 241, 0.1)', borderLeft: '4px solid var(--color-primary)', borderRadius: '0 8px 8px 0', fontSize: '13px' }}>
                                💡 <strong>Tính năng đặc biệt:</strong> Di chuột (Hover) qua các từ vựng hoặc chữ Kanji có gạch chân nét đứt màu xanh để xem cách phát âm, ý nghĩa Hán Việt và định nghĩa từ điển tức thì!
                            </div>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <span className="empty-state-icon">📚</span>
                            <h3 style={{ color: 'var(--color-text-title)', fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                                Sẵn sàng luyện kỹ năng Đọc hiểu
                            </h3>
                            <p style={{ fontSize: '14px', maxWidth: '360px' }}>
                                Chọn một bài học ở danh sách bên trái để mở rộng vốn từ và rèn luyện kỹ năng phân tích cú pháp tiếng Nhật.
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default ReadingModule
