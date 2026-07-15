import { useState, useEffect } from 'react'

const API_SRS = 'http://localhost:8080/api/srs'

function SRSModule() {
    const [user, setUser] = useState(null)
    const [stats, setStats] = useState(null)
    const [loadingStats, setLoadingStats] = useState(false)
    
    // Active review session state
    const [sessionType, setSessionType] = useState(null) // 'VOCABULARY', 'KANJI', 'GRAMMAR'
    const [dueItems, setDueItems] = useState([])
    const [originalDueCount, setOriginalDueCount] = useState(0)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isFlipped, setIsFlipped] = useState(false)
    const [loadingSession, setLoadingSession] = useState(false)
    
    // Load user on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('nihongo_user')
        if (savedUser) {
            setUser(JSON.parse(savedUser))
        }
    }, [])

    // Fetch stats when user is loaded
    useEffect(() => {
        if (user) {
            fetchStats()
        }
    }, [user, sessionType]) // refetch stats when session finishes/returns to menu

    const fetchStats = async () => {
        if (!user) return
        const userId = user.userID || user.userId
        setLoadingStats(true)
        try {
            const res = await fetch(`${API_SRS}/stats?userID=${userId}`)
            if (res.ok) {
                const data = await res.json()
                setStats(data)
            }
        } catch (error) {
            console.error("Lỗi lấy thống kê SRS:", error)
        }
        setLoadingStats(false)
    }

    const startSession = async (type) => {
        if (!user) return
        const userId = user.userID || user.userId
        setLoadingSession(true)
        setSessionType(type)
        setCurrentIndex(0)
        setIsFlipped(false)
        try {
            const res = await fetch(`${API_SRS}/due?userID=${userId}&itemType=${type}`)
            if (res.ok) {
                const data = await res.json()
                setDueItems(data)
                setOriginalDueCount(data.length)
            }
        } catch (error) {
            console.error("Lỗi tải thẻ ôn tập:", error)
        }
        setLoadingSession(false)
    }

    const handleRating = async (rating) => {
        if (dueItems.length === 0) return
        
        const currentItem = dueItems[currentIndex]
        
        try {
            // Send review result to backend
            const res = await fetch(`${API_SRS}/review`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    srsID: currentItem.srsID,
                    rating: rating
                })
            })
            
            if (res.ok) {
                // If rating < 3 (forgot/again), insert the card back into the end of the queue
                // so the user has to recall it again in this session
                if (rating < 3) {
                    const reQueuedItem = { ...currentItem, repetitions: 0, intervalDays: 1 }
                    setDueItems(prev => {
                        const updated = [...prev]
                        updated.push(reQueuedItem)
                        return updated
                    })
                }

                // Smoothly progress to the next card
                setIsFlipped(false)
                setTimeout(() => {
                    setCurrentIndex(prev => prev + 1)
                }, 200)
            } else {
                alert("Lỗi lưu kết quả ôn tập.")
            }
        } catch (error) {
            console.error("Lỗi gửi review:", error)
        }
    }

    // Keyboard shortcuts: Space to flip, 1-4 for ratings
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (sessionType && dueItems.length > 0 && currentIndex < dueItems.length) {
                if (e.code === 'Space') {
                    e.preventDefault()
                    setIsFlipped(prev => !prev)
                } else if (isFlipped) {
                    if (e.key === '1') handleRating(1) // Lại
                    else if (e.key === '2') handleRating(3) // Khó
                    else if (e.key === '3') handleRating(4) // Tốt
                    else if (e.key === '4') handleRating(5) // Dễ
                }
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [sessionType, dueItems, currentIndex, isFlipped])

    // Speech voice synthesis
    const speakWord = (text, e) => {
        if (e) e.stopPropagation()
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel() // stop current speech
            const utterance = new SpeechSynthesisUtterance(text)
            utterance.lang = 'ja-JP'
            utterance.rate = 0.8
            window.speechSynthesis.speak(utterance)
        }
    }

    // Progress bar calculations
    const reviewedCount = currentIndex
    const remainingCount = dueItems.length - currentIndex
    const progressPercent = originalDueCount > 0 
        ? Math.min(100, Math.round((reviewedCount / originalDueCount) * 100)) 
        : 0

    if (!user) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
                <p>Vui lòng đăng nhập để sử dụng chức năng Ôn Tập Lặp Lại Ngắt Quãng.</p>
            </div>
        )
    }

    return (
        <div style={{ minHeight: '600px' }}>
            
            {/* OVERVIEW DASHBOARD */}
            {!sessionType && (
                <div>
                    <div className="hero-section" style={{ padding: '30px 24px', marginBottom: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                            <div>
                                <h1 style={{ fontSize: '24px', color: 'var(--color-text-title)', fontWeight: '800', margin: 0 }}>
                                    🧠 Hộp Thẻ Ghi Nhớ Lặp Lại Ngắt Quãng (SRS)
                                </h1>
                                <p style={{ color: 'var(--color-text-body)', fontSize: '14px', marginTop: '6px', maxWidth: '700px' }}>
                                    Ôn tập từ vựng, chữ Kanji, và ngữ pháp theo phương pháp khoa học của thuật toán SM-2. Hệ thống sẽ tự động tính toán thời gian tối ưu để nhắc nhở bạn trước khi bạn chuẩn bị quên.
                                </p>
                            </div>
                            <button className="btn btn-secondary" onClick={fetchStats} disabled={loadingStats} style={{ padding: '8px 16px', fontSize: '13px' }}>
                                {loadingStats ? '⌛ Đang cập nhật...' : '🔄 Làm mới dữ liệu'}
                            </button>
                        </div>
                    </div>

                    {loadingStats && !stats ? (
                        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', margin: '40px 0' }} className="animate-pulse">
                            Đang kết nối kho dữ liệu SRS cá nhân...
                        </p>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                            
                            {/* VOCAB SRS CARD */}
                            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <h3 style={{ color: 'var(--color-text-title)', fontSize: '18px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            📖 Từ Vựng Nhật Ngữ
                                        </h3>
                                        <span style={{ fontSize: '11px', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--color-primary-light)', padding: '2px 8px', borderRadius: '20px', fontWeight: 'bold' }}>
                                            Hộp số 1
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '4px' }}>
                                        Ôn cách đọc Kanji, nghĩa tiếng Việt và ví dụ câu.
                                    </p>
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '20px', textAlign: 'center' }}>
                                        <div style={{ background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-accent)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.VOCABULARY?.due || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Cần Ôn</span>
                                        </div>
                                        <div style={{ background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-secondary)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.VOCABULARY?.learning || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Đang Học</span>
                                        </div>
                                        <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-success)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.VOCABULARY?.mastered || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Đã Thuộc</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <button 
                                    className="btn btn-primary" 
                                    style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
                                    onClick={() => startSession('VOCABULARY')}
                                    disabled={!stats?.VOCABULARY?.due}
                                >
                                    {stats?.VOCABULARY?.due ? `⚡ Ôn Tập Ngay (${stats.VOCABULARY.due})` : '✅ Đã hoàn thành'}
                                </button>
                            </div>

                            {/* KANJI SRS CARD */}
                            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <h3 style={{ color: 'var(--color-text-title)', fontSize: '18px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            ⛩️ Chữ Hán Kanji
                                        </h3>
                                        <span style={{ fontSize: '11px', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--color-secondary)', padding: '2px 8px', borderRadius: '20px', fontWeight: 'bold' }}>
                                            Hộp số 2
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '4px' }}>
                                        Ôn âm On, âm Kun, nghĩa Hán Việt và nét vẽ chữ Hán.
                                    </p>
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '20px', textAlign: 'center' }}>
                                        <div style={{ background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-accent)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.KANJI?.due || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Cần Ôn</span>
                                        </div>
                                        <div style={{ background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-secondary)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.KANJI?.learning || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Đang Học</span>
                                        </div>
                                        <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-success)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.KANJI?.mastered || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Đã Thuộc</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <button 
                                    className="btn btn-primary" 
                                    style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
                                    onClick={() => startSession('KANJI')}
                                    disabled={!stats?.KANJI?.due}
                                >
                                    {stats?.KANJI?.due ? `⚡ Ôn Tập Ngay (${stats.KANJI.due})` : '✅ Đã hoàn thành'}
                                </button>
                            </div>

                            {/* GRAMMAR SRS CARD */}
                            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <h3 style={{ color: 'var(--color-text-title)', fontSize: '18px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            📐 Cấu Trúc Ngữ Pháp
                                        </h3>
                                        <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--color-success)', padding: '2px 8px', borderRadius: '20px', fontWeight: 'bold' }}>
                                            Hộp số 3
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '4px' }}>
                                        Ôn ý nghĩa cấu trúc câu, giải thích ngữ pháp và đặt câu mẫu.
                                    </p>
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '20px', textAlign: 'center' }}>
                                        <div style={{ background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-accent)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.GRAMMAR?.due || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Cần Ôn</span>
                                        </div>
                                        <div style={{ background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-secondary)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.GRAMMAR?.learning || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Đang Học</span>
                                        </div>
                                        <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: '10px', padding: '10px' }}>
                                            <span style={{ color: 'var(--color-success)', fontSize: '20px', fontWeight: '800', display: 'block' }}>
                                                {stats?.GRAMMAR?.mastered || 0}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Đã Thuộc</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <button 
                                    className="btn btn-primary" 
                                    style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
                                    onClick={() => startSession('GRAMMAR')}
                                    disabled={!stats?.GRAMMAR?.due}
                                >
                                    {stats?.GRAMMAR?.due ? `⚡ Ôn Tập Ngay (${stats.GRAMMAR.due})` : '✅ Đã hoàn thành'}
                                </button>
                            </div>

                        </div>
                    )}
                </div>
            )}

            {/* STUDY SESSION VIEW */}
            {sessionType && (
                <div style={{ maxWidth: '650px', margin: '0 auto' }}>
                    
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div>
                            <button 
                                className="btn btn-secondary" 
                                onClick={() => setSessionType(null)} 
                                style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px' }}
                            >
                                ⬅️ Thoát phiên ôn
                            </button>
                        </div>
                        <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>
                            Đang ôn: {sessionType === 'VOCABULARY' ? 'Từ vựng' : sessionType === 'KANJI' ? 'Kanji' : 'Ngữ pháp'}
                        </span>
                    </div>

                    {loadingSession ? (
                        <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
                            <p className="animate-pulse" style={{ color: 'var(--color-text-muted)' }}>Đang tạo bộ thẻ ôn tập...</p>
                        </div>
                    ) : dueItems.length === 0 ? (
                        <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
                            <span style={{ fontSize: '50px' }}>🎉</span>
                            <h2 style={{ color: 'var(--color-text-title)', marginTop: '10px' }}>Tuyệt vời!</h2>
                            <p style={{ color: 'var(--color-text-body)', marginTop: '8px' }}>
                                Bạn đã hoàn thành toàn bộ thẻ ôn tập của phần này cho ngày hôm nay!
                            </p>
                            <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => setSessionType(null)}>
                                Quay lại trang chủ SRS
                            </button>
                        </div>
                    ) : currentIndex >= dueItems.length ? (
                        <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
                            <span style={{ fontSize: '50px' }}>🙌</span>
                            <h2 style={{ color: 'var(--color-text-title)', marginTop: '10px' }}>Hoàn thành!</h2>
                            <p style={{ color: 'var(--color-text-body)', marginTop: '8px' }}>
                                Bạn đã giải quyết xong {originalDueCount} lượt ôn tập trong phiên này.
                            </p>
                            <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => setSessionType(null)}>
                                Quay lại trang chủ SRS
                            </button>
                        </div>
                    ) : (
                        // Active card display
                        <div>
                            {/* Progress bar */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                                <span>Tiến độ: {currentIndex}/{dueItems.length} thẻ</span>
                                <span>Đã ôn: {progressPercent}%</span>
                            </div>
                            <div style={{ height: '6px', background: 'var(--color-border)', borderRadius: '10px', overflow: 'hidden', marginBottom: '24px' }}>
                                <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', transition: 'width 0.2s ease' }} />
                            </div>

                            {/* Flashcard container */}
                            <div 
                                className="flashcard-wrapper" 
                                onClick={() => setIsFlipped(!isFlipped)} 
                                style={{ width: '100%', minHeight: '360px', height: 'auto', marginBottom: '24px' }}
                            >
                                <div className={`flashcard ${isFlipped ? 'flipped' : ''}`} style={{ minHeight: '360px', height: 'auto' }}>
                                    
                                    {/* FRONT */}
                                    <div className="flashcard-front" style={{ padding: '40px 20px', minHeight: '360px', height: '100%' }}>
                                        <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-primary-light)', letterSpacing: '2px', position: 'absolute', top: '20px' }}>
                                            Câu hỏi (Mặt trước)
                                        </span>
                                        
                                        {/* Vocabulary Front */}
                                        {sessionType === 'VOCABULARY' && (
                                            <div style={{ textAlign: 'center' }}>
                                                <h1 className="jp-text" style={{ fontSize: '58px', color: '#fff', fontWeight: '900', marginBottom: '16px' }}>
                                                    {dueItems[currentIndex].details?.word}
                                                </h1>
                                                <button 
                                                    className="btn btn-secondary" 
                                                    style={{ border: 'none', background: 'rgba(255,255,255,0.08)', borderRadius: '50%', width: '40px', height: '40px', padding: 0 }}
                                                    onClick={(e) => speakWord(dueItems[currentIndex].details?.word, e)}
                                                >
                                                    🔊
                                                </button>
                                            </div>
                                        )}

                                        {/* Kanji Front */}
                                        {sessionType === 'KANJI' && (
                                            <div style={{ textAlign: 'center' }}>
                                                <h1 className="jp-text" style={{ fontSize: '90px', color: '#fff', fontWeight: '900', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', width: '150px', height: '150px', borderRadius: '20px', margin: '0 auto 16px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                    {dueItems[currentIndex].details?.character}
                                                </h1>
                                            </div>
                                        )}

                                        {/* Grammar Front */}
                                        {sessionType === 'GRAMMAR' && (
                                            <div style={{ textAlign: 'center', padding: '0 10px' }}>
                                                <h1 className="jp-text" style={{ fontSize: '32px', color: '#fff', fontWeight: '800', lineHeight: '1.4' }}>
                                                    {dueItems[currentIndex].details?.pattern}
                                                </h1>
                                            </div>
                                        )}

                                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', position: 'absolute', bottom: '20px' }}>
                                            Nhấn SPACE hoặc Click thẻ để lật đáp án 🔄
                                        </span>
                                    </div>

                                    {/* BACK */}
                                    <div className="flashcard-back" style={{ padding: '30px 20px', minHeight: '360px', height: '100%', justifyContent: 'flex-start', overflowY: 'auto' }}>
                                        <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-secondary)', letterSpacing: '2px', marginBottom: '14px' }}>
                                            Đáp án (Mặt sau)
                                        </span>

                                        {/* Vocabulary Back */}
                                        {sessionType === 'VOCABULARY' && (
                                            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                                <h2 className="jp-text" style={{ fontSize: '36px', color: '#fff', fontWeight: '800' }}>
                                                    {dueItems[currentIndex].details?.word}
                                                </h2>
                                                <p className="jp-text" style={{ fontSize: '20px', color: 'var(--color-primary-light)', fontWeight: '600' }}>
                                                    {dueItems[currentIndex].details?.reading}
                                                </p>
                                                
                                                <div style={{ background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)', padding: '8px 20px', borderRadius: '8px', fontSize: '15px', color: '#fff', textAlign: 'center', marginTop: '6px', maxWidth: '100%' }}>
                                                    🎯 {dueItems[currentIndex].details?.meaning}
                                                </div>

                                                {dueItems[currentIndex].details?.example && (
                                                    <div style={{ marginTop: '12px', background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', width: '100%' }}>
                                                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', fontWeight: 'bold' }}>Ví dụ:</span>
                                                        <p className="jp-text" style={{ fontSize: '13px', color: 'var(--color-text-light)', marginTop: '2px', fontStyle: 'italic', lineHeight: '1.4' }}>
                                                            {dueItems[currentIndex].details?.example}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Kanji Back */}
                                        {sessionType === 'KANJI' && (
                                            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                                                    <h2 className="jp-text" style={{ fontSize: '48px', color: '#fff', fontWeight: '800' }}>
                                                        {dueItems[currentIndex].details?.character}
                                                    </h2>
                                                    <div style={{ textAlign: 'left' }}>
                                                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Hán Việt</span>
                                                        <p style={{ color: 'var(--color-primary-light)', fontSize: '20px', fontWeight: '800', margin: 0 }}>
                                                            {dueItems[currentIndex].details?.meaning}
                                                        </p>
                                                    </div>
                                                </div>
                                                
                                                <div style={{ width: '100%', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', border: '1px solid var(--color-border)', fontSize: '13px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
                                                    <div>
                                                        <strong style={{ color: 'var(--color-text-muted)' }}>Âm On (Onyomi):</strong>{' '}
                                                        <span className="jp-text" style={{ color: '#fff', fontSize: '14px' }}>{dueItems[currentIndex].details?.onyomi || '—'}</span>
                                                    </div>
                                                    <div>
                                                        <strong style={{ color: 'var(--color-text-muted)' }}>Âm Kun (Kunyomi):</strong>{' '}
                                                        <span className="jp-text" style={{ color: '#fff', fontSize: '14px' }}>{dueItems[currentIndex].details?.kunyomi || '—'}</span>
                                                    </div>
                                                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '6px', display: 'flex', justifyContent: 'space-between' }}>
                                                        <span>Bộ thủ: <strong>{dueItems[currentIndex].details?.radical}</strong></span>
                                                        <span>Số nét: <strong>{dueItems[currentIndex].details?.strokeCount} nét</strong></span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Grammar Back */}
                                        {sessionType === 'GRAMMAR' && (
                                            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
                                                <h2 className="jp-text" style={{ fontSize: '22px', color: '#fff', fontWeight: '800', borderBottom: '1px solid var(--color-border)', paddingBottom: '6px' }}>
                                                    {dueItems[currentIndex].details?.pattern}
                                                </h2>
                                                <p style={{ color: 'var(--color-secondary)', fontSize: '14px', fontWeight: '600' }}>
                                                    Ý nghĩa: {dueItems[currentIndex].details?.meaning}
                                                </p>
                                                
                                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', fontSize: '13px', lineHeight: '1.5' }}>
                                                    <strong style={{ color: 'var(--color-text-muted)', fontSize: '11px', display: 'block', marginBottom: '2px' }}>Cách dùng:</strong>
                                                    <p style={{ color: 'var(--color-text-light)' }}>
                                                        {dueItems[currentIndex].details?.explanation}
                                                    </p>
                                                </div>

                                                {dueItems[currentIndex].details?.example && (
                                                    <div style={{ background: 'rgba(21, 27, 44, 0.4)', border: '1px solid rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px' }}>
                                                        <strong style={{ color: 'var(--color-text-muted)', fontSize: '11px', display: 'block', marginBottom: '2px' }}>Ví dụ:</strong>
                                                        <p className="jp-text" style={{ color: '#fff', fontSize: '13px', lineHeight: '1.4' }}>
                                                            {dueItems[currentIndex].details?.example}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: 'auto', paddingTop: '10px' }}>
                                            Click thẻ để lật lại mặt câu hỏi 🔄
                                        </span>
                                    </div>
                                    
                                </div>
                            </div>

                            {/* SRS Rating Control Panel */}
                            {isFlipped ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                                        <button 
                                            className="btn" 
                                            onClick={(e) => { e.stopPropagation(); handleRating(1); }}
                                            style={{ background: '#f43f5e', color: '#fff', padding: '12px 6px', fontSize: '13px', display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                                        >
                                            <strong style={{ fontSize: '15px' }}>Lại (1)</strong>
                                            <span style={{ fontSize: '10px', opacity: 0.8, marginTop: '2px' }}>Quên / 5m</span>
                                        </button>
                                        
                                        <button 
                                            className="btn" 
                                            onClick={(e) => { e.stopPropagation(); handleRating(3); }}
                                            style={{ background: '#f59e0b', color: '#fff', padding: '12px 6px', fontSize: '13px', display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                                        >
                                            <strong style={{ fontSize: '15px' }}>Khó (2)</strong>
                                            <span style={{ fontSize: '10px', opacity: 0.8, marginTop: '2px' }}>Xem lại</span>
                                        </button>
                                        
                                        <button 
                                            className="btn" 
                                            onClick={(e) => { e.stopPropagation(); handleRating(4); }}
                                            style={{ background: '#6366f1', color: '#fff', padding: '12px 6px', fontSize: '13px', display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                                        >
                                            <strong style={{ fontSize: '15px' }}>Tốt (3)</strong>
                                            <span style={{ fontSize: '10px', opacity: 0.8, marginTop: '2px' }}>Dãn cách</span>
                                        </button>
                                        
                                        <button 
                                            className="btn" 
                                            onClick={(e) => { e.stopPropagation(); handleRating(5); }}
                                            style={{ background: '#10b981', color: '#fff', padding: '12px 6px', fontSize: '13px', display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                                        >
                                            <strong style={{ fontSize: '15px' }}>Dễ (4)</strong>
                                            <span style={{ fontSize: '10px', opacity: 0.8, marginTop: '2px' }}>Tăng tốc</span>
                                        </button>
                                    </div>
                                    <p style={{ textAlign: 'center', fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                                        Mẹo: Bạn có thể nhấn các phím số <strong>1, 2, 3, 4</strong> tương ứng để đánh giá nhanh.
                                    </p>
                                </div>
                            ) : (
                                <button 
                                    className="btn btn-primary" 
                                    style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '15px' }}
                                    onClick={(e) => { e.stopPropagation(); setIsFlipped(true); }}
                                >
                                    👁️ Hiện Đáp Án (Phím cách / Space)
                                </button>
                            )}

                        </div>
                    )}

                </div>
            )}

        </div>
    )
}

export default SRSModule
