import { useState, useRef, useEffect } from 'react'

function ListeningModule({ dataList, loading, searchKeyword, setSearchKeyword }) {
    const [selectedItem, setSelectedItem] = useState(null)
    const [playbackRate, setPlaybackRate] = useState(1)
    const [showTranscript, setShowTranscript] = useState(true) // Open by default for concurrent viewing
    const [isPlaying, setIsPlaying] = useState(false)
    const audioRef = useRef(null)

    const filteredData = dataList.filter(item =>
        String(item.title || '').toLowerCase().includes(searchKeyword.toLowerCase())
    )

    useEffect(() => {
        setIsPlaying(false)
        setShowTranscript(true) // Keep transcript visible when changing lessons
        if (audioRef.current) {
            audioRef.current.load()
            audioRef.current.playbackRate = playbackRate
        }
    }, [selectedItem])

    const handleSelect = (item) => {
        setSelectedItem(item)
    }

    const handlePlayPause = () => {
        if (!audioRef.current) return
        if (isPlaying) {
            audioRef.current.pause()
            setIsPlaying(false)
        } else {
            audioRef.current.play()
            setIsPlaying(true)
        }
    }

    const handleSpeedChange = (e) => {
        const rate = parseFloat(e.target.value)
        setPlaybackRate(rate)
        if (audioRef.current) {
            audioRef.current.playbackRate = rate
        }
    }

    const skipTime = (seconds) => {
        if (audioRef.current) {
            audioRef.current.currentTime += seconds
        }
    }

    return (
        <div>
            <div className="layout-grid">

                {/* BÊN TRÁI: DANH SÁCH BÀI NGHE */}
                <div className="list-panel">
                    <div className="search-container">
                        <span className="search-icon-fixed">🔍</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Tìm kiếm bài nghe..."
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                        />
                    </div>

                    <div className="list-scroll">
                        {loading && <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)' }} className="animate-pulse">Đang tải bài nghe...</p>}
                        {!loading && filteredData.length === 0 && (
                            <p style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)', fontSize: '14px' }}>Không tìm thấy bài nghe nào.</p>
                        )}

                        {filteredData.map((item, idx) => {
                            const isSelected = selectedItem?.listeningId === item.listeningId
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
                                        <span style={{ fontSize: '10px', background: 'rgba(6, 182, 212, 0.2)', color: 'var(--color-secondary)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>
                                            N{item.levelId || 5}
                                        </span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* BÊN PHẢI: CHI TIẾT BÀI NGHE - THIẾT KẾ ĐỒNG THỜI NGHE VÀ XEM SCRIPT */}
                <div className="detail-panel">
                    {selectedItem ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            <div>
                                <span style={{ fontSize: '12px', background: 'var(--color-secondary)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold', marginRight: '8px' }}>
                                    JLPT N{selectedItem.levelId || 5}
                                </span>
                                <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Luyện Nghe hiểu âm thanh</span>
                            </div>

                            <h2 style={{ color: 'var(--color-text-title)', fontSize: '20px', fontWeight: '800' }}>
                                {selectedItem.title}
                            </h2>

                            {/* Thiết kế chia cột để nghe và xem transcript đồng thời */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', alignItems: 'start' }}>

                                {/* Cột con trái: Trình phát Audio */}
                                <div className="audio-player-card" style={{ marginBottom: 0 }}>
                                    {selectedItem && (
                                        <audio
                                            ref={audioRef}
                                            /* Ghi trực tiếp chuỗi 'http://localhost' để triệt tiêu hoàn toàn chữ undefined */
                                            src={selectedItem?.audio_url ? `http://localhost${selectedItem.audio_url}` : null}
                                            onPlay={() => setIsPlaying(true)}
                                            onPause={() => setIsPlaying(false)}
                                            onEnded={() => setIsPlaying(false)}
                                            style={{ display: 'none' }}
                                        />
                                    )}

                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px', height: '60px', marginBottom: '15px' }}>
                                        {[...Array(26)].map((_, i) => {
                                            const h = isPlaying ? Math.floor(Math.random() * 40) + 10 : 15
                                            return (
                                                <span
                                                    key={i}
                                                    style={{
                                                        width: '4px',
                                                        height: `${h}px`,
                                                        backgroundColor: isPlaying ? 'var(--color-secondary)' : 'var(--color-border)',
                                                        borderRadius: '2px',
                                                        transition: 'height 0.15s ease'
                                                    }}
                                                />
                                            )
                                        })}
                                    </div>

                                    {/* Playback Controls */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                                            <button className="btn btn-secondary" onClick={() => skipTime(-10)} style={{ padding: '8px 12px', fontSize: '12px' }} title="Lùi lại 10s">
                                                ⏪ 10s
                                            </button>
                                            <button
                                                className="btn btn-primary"
                                                onClick={handlePlayPause}
                                                style={{ padding: '8px 16px', fontSize: '13px', background: 'linear-gradient(135deg, var(--color-secondary), #0891b2)' }}
                                            >
                                                {isPlaying ? '⏸️ Tạm Dừng' : '▶️ Phát Audio'}
                                            </button>
                                            <button className="btn btn-secondary" onClick={() => skipTime(10)} style={{ padding: '8px 12px', fontSize: '12px' }} title="Tua tới 10s">
                                                10s ⏩
                                            </button>
                                        </div>

                                        {/* Speed controls */}
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '10px' }}>
                                            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Tốc độ phát:</span>
                                            <select
                                                value={playbackRate}
                                                onChange={handleSpeedChange}
                                                className="audio-speed-selector"
                                                style={{ fontSize: '12px', padding: '4px 8px' }}
                                            >
                                                <option value="0.75">0.75x (Chậm)</option>
                                                <option value="1.0">1.0x (Chuẩn)</option>
                                                <option value="1.25">1.25x (Nhanh)</option>
                                                <option value="1.5">1.5x (Rất nhanh)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Cột con phải: Kịch bản nghe Transcript */}
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <strong style={{ color: 'var(--color-text-title)', fontSize: '13px' }}>📝 Kịch bản nghe (Transcript):</strong>
                                        <button
                                            onClick={() => setShowTranscript(!showTranscript)}
                                            className="btn btn-secondary"
                                            style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '6px' }}
                                        >
                                            {showTranscript ? 'Ẩn bản văn' : 'Hiện bản văn'}
                                        </button>
                                    </div>

                                    {showTranscript ? (
                                        <div
                                            className="jp-text"
                                            style={{
                                                background: '#121824',
                                                padding: '16px',
                                                borderRadius: '10px',
                                                border: '1px solid var(--color-border)',
                                                whiteSpace: 'pre-wrap',
                                                color: '#e2e8f0',
                                                lineHeight: '1.8',
                                                fontSize: '14px',
                                                maxHeight: '220px',
                                                overflowY: 'auto'
                                            }}
                                        >
                                            {selectedItem.transcript || "Không có kịch bản nghe cho bài học này."}
                                        </div>
                                    ) : (
                                        <div style={{ textAlign: 'center', padding: '24px', background: 'rgba(21, 27, 44, 0.4)', borderRadius: '10px', border: '1px dashed var(--color-border)' }}>
                                            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                                                Transcript đã ẩn. Hãy tập trung luyện nghe để ghi nhớ âm tiết và luyện phản xạ.
                                            </p>
                                        </div>
                                    )}
                                </div>

                            </div>

                            <div style={{ padding: '12px 16px', background: 'rgba(6, 182, 212, 0.08)', borderLeft: '4px solid var(--color-secondary)', borderRadius: '0 8px 8px 0', fontSize: '13px' }}>
                                💡 <strong>Mẹo đồng thời:</strong> Hãy bật hiển thị Transcript, vừa bấm nút phát âm thanh vừa đối chiếu văn bản để nhận biết âm điệu và các từ nối câu.
                            </div>

                        </div>
                    ) : (
                        <div className="empty-state">
                            <span className="empty-state-icon">🎧</span>
                            <h3 style={{ color: 'var(--color-text-title)', fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                                Sẵn sàng luyện kỹ năng Nghe hiểu
                            </h3>
                            <p style={{ fontSize: '14px', maxWidth: '360px' }}>
                                Chọn một bài học nghe ở danh sách bên trái để luyện tập phản xạ âm thanh, ngữ điệu và phát âm chuẩn Nhật Bản.
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default ListeningModule