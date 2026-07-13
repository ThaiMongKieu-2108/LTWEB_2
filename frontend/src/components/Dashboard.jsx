import { useState, useEffect } from 'react'

function Dashboard({ 
    stats = {}, 
    selectedLevel, 
    setCurrentTab 
}) {
    const [streak, setStreak] = useState(0)
    const [learnedStats, setLearnedStats] = useState({ vocab: 0, kanji: 0, grammar: 0 })
    const [srsStats, setSrsStats] = useState(null)
    const [loadingSrs, setLoadingSrs] = useState(false)

    const proverbs = [
        { jp: "継続は力なり", reading: "けいぞくはちからなり (Keizoku wa chikara nari)", vi: "Kiên trì chính là sức mạnh. Hành trình vạn dặm bắt đầu từ một bước chân." },
        { jp: "七転び八起き", reading: "ななころびやおき (Nana korobi ya oki)", vi: "Ngã bảy lần, đứng dậy tám lần. Thất bại là mẹ của thành công." },
        { jp: "習うより慣れよ", reading: "ならうよりなれよ (Narau yori nareyo)", vi: "Trăm hay không bằng tay quen. Thực hành nhiều sẽ thành kỹ năng." },
        { jp: "一生懸命", reading: "いっしょうけんめい (Isshoukenmei)", vi: "Cố gắng hết sức mình. Nỗ lực hết khả năng trong từng mục tiêu học tập." }
    ]

    const [randomProverb, setRandomProverb] = useState(proverbs[0])

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId || 'guest'

        // Load streak from localStorage
        const storedStreak = localStorage.getItem(`nihongo_streak_${userId}`)
        if (storedStreak) {
            setStreak(parseInt(storedStreak, 10))
        } else {
            localStorage.setItem(`nihongo_streak_${userId}`, '3') // Give a default welcome streak of 3
            setStreak(3)
        }

        // Load learned counts
        const vocabHistory = JSON.parse(localStorage.getItem(`learned_vocab_${userId}`) || '[]')
        const kanjiHistory = JSON.parse(localStorage.getItem(`learned_kanji_${userId}`) || '[]')
        const grammarHistory = JSON.parse(localStorage.getItem(`learned_grammar_${userId}`) || '[]')
        
        setLearnedStats({
            vocab: vocabHistory.length,
            kanji: kanjiHistory.length,
            grammar: grammarHistory.length
        })

        // Pick a random proverb
        const idx = Math.floor(Math.random() * proverbs.length)
        setRandomProverb(proverbs[idx])

        // Fetch SRS stats
        const fetchSrsStats = async () => {
            const actualUserId = user.userID || user.userId
            if (!actualUserId) return
            
            setLoadingSrs(true)
            try {
                const res = await fetch(`http://localhost:8080/api/srs/stats?userID=${actualUserId}`)
                if (res.ok) {
                    const data = await res.json()
                    setSrsStats(data)
                }
            } catch (error) {
                console.error("Lỗi lấy thống kê SRS ở dashboard:", error)
            }
            setLoadingSrs(false)
        }
        fetchSrsStats()
    }, [selectedLevel])

    const incrementStreak = () => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId || 'guest'
        const newStreak = streak + 1
        setStreak(newStreak)
        localStorage.setItem(`nihongo_streak_${userId}`, String(newStreak))
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Chào mừng & Streak */}
            <div className="streak-card">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '4px' }}>Chào mừng bạn đến với NihongoBoost!</h2>
                    <p style={{ color: '#c7d2fe', fontSize: '14px' }}>Hôm nay là một ngày tuyệt vời để nâng trình độ Tiếng Nhật của bạn lên tầm cao mới!</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.1)', padding: '10px 18px', borderRadius: '12px', cursor: 'pointer' }} onClick={incrementStreak}>
                    <span style={{ fontSize: '28px' }}>🔥</span>
                    <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '20px', fontWeight: '800', display: 'block', lineHeight: '1.2' }}>{streak} Ngày</span>
                        <span style={{ fontSize: '10px', textTransform: 'uppercase', color: '#a5b4fc', letterSpacing: '1px' }}>Streak Học Tập</span>
                    </div>
                </div>
            </div>

            {/* Bố cục chính Dashboard */}
            <div className="dashboard-grid">
                
                {/* Cột trái: Tiến trình & Tục ngữ */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Tục ngữ khích lệ */}
                    <div className="card" style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', border: '1px solid #334155' }}>
                        <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-primary-light)', letterSpacing: '1.5px', fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>Danh ngôn hàng ngày • Nhật Bản</span>
                        <h2 className="jp-text" style={{ fontSize: '32px', color: '#fff', margin: '0 0 8px 0', fontWeight: '900' }}>{randomProverb.jp}</h2>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '14px', fontStyle: 'italic', marginBottom: '8px' }}>{randomProverb.reading}</p>
                        <p style={{ color: 'var(--color-text-body)', fontSize: '15px', borderLeft: '3px solid var(--color-secondary)', paddingLeft: '12px' }}>{randomProverb.vi}</p>
                    </div>

                    {/* Thống kê SRS lặp lại ngắt quãng */}
                    <div className="card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.03) 0%, rgba(6, 182, 212, 0.03) 100%)', borderColor: 'rgba(99, 102, 241, 0.25)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                                🧠 Hộp Trí Nhớ Spaced Repetition (SRS)
                            </h3>
                            <span style={{ background: 'rgba(99, 102, 241, 0.2)', color: 'var(--color-primary-light)', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold' }}>
                                SM-2 Active
                            </span>
                        </div>
                        
                        {loadingSrs ? (
                            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: 0 }} className="animate-pulse">Đang đo trạng thái hồi tưởng...</p>
                        ) : srsStats ? (() => {
                            const vocabDue = srsStats.VOCABULARY?.due || 0;
                            const kanjiDue = srsStats.KANJI?.due || 0;
                            const grammarDue = srsStats.GRAMMAR?.due || 0;
                            const totalDue = vocabDue + kanjiDue + grammarDue;
                            
                            const vocabTotal = srsStats.VOCABULARY?.total || 0;
                            const kanjiTotal = srsStats.KANJI?.total || 0;
                            const grammarTotal = srsStats.GRAMMAR?.total || 0;
                            const totalCards = vocabTotal + kanjiTotal + grammarTotal;
                            
                            return (
                                <div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                        <div style={{ background: 'rgba(255,255,255,0.01)', padding: '12px', borderRadius: '10px', border: '1px solid var(--color-border)' }}>
                                            <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '600' }}>CẦN ÔN HÔM NAY</span>
                                            <strong style={{ fontSize: '20px', color: totalDue > 0 ? 'var(--color-accent)' : 'var(--color-success)', fontWeight: '800' }}>
                                                {totalDue} thẻ
                                            </strong>
                                        </div>
                                        <div style={{ background: 'rgba(255,255,255,0.01)', padding: '12px', borderRadius: '10px', border: '1px solid var(--color-border)' }}>
                                            <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '600' }}>TỔNG SỐ THẺ SRS</span>
                                            <strong style={{ fontSize: '20px', color: 'var(--color-primary-light)', fontWeight: '800' }}>
                                                {totalCards} thẻ
                                            </strong>
                                        </div>
                                    </div>
                                    
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                                        <span style={{ fontSize: '13px', color: 'var(--color-text-body)' }}>
                                            {totalDue > 0 
                                                ? `⚡ Bạn có ${totalDue} từ/chữ đến hạn ôn để giữ độ nhạy bén.` 
                                                : `✅ Rất tốt! Bạn không có thẻ nào bị trễ hạn hôm nay.`
                                            }
                                        </span>
                                        <button 
                                            className={`btn ${totalDue > 0 ? 'btn-primary' : 'btn-secondary'}`} 
                                            onClick={() => setCurrentTab('srs')}
                                            style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '8px' }}
                                        >
                                            {totalDue > 0 ? '⚡ Ôn Tập Ngay' : '🧠 Vào SRS'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })() : (
                            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: 0 }}>Chưa kích hoạt lộ trình ôn tập lặp lại ngắt quãng.</p>
                        )}
                    </div>

                    {/* Tiến độ chi tiết từng phân môn */}
                    <div className="card">
                        <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '16px', fontWeight: '700' }}>Tiến độ học cấp độ JLPT {selectedLevel}</h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '4px' }}>
                                    <span style={{ color: 'var(--color-text-light)', fontWeight: '500' }}>📖 Từ vựng đã thuộc</span>
                                    <span style={{ color: 'var(--color-primary-light)', fontWeight: '700' }}>{learnedStats.vocab} / {stats.vocab || 0} từ</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill" style={{ width: `${stats.vocab ? Math.min(100, (learnedStats.vocab / stats.vocab) * 100) : 0}%` }} />
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '4px' }}>
                                    <span style={{ color: 'var(--color-text-light)', fontWeight: '500' }}>📐 Mẫu ngữ pháp đã học</span>
                                    <span style={{ color: 'var(--color-secondary)', fontWeight: '700' }}>{learnedStats.grammar} / {stats.grammar || 0} mẫu</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill" style={{ background: 'var(--color-secondary)', width: `${stats.grammar ? Math.min(100, (learnedStats.grammar / stats.grammar) * 100) : 0}%` }} />
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '4px' }}>
                                    <span style={{ color: 'var(--color-text-light)', fontWeight: '500' }}>⛩️ Chữ Kanji ghi nhớ</span>
                                    <span style={{ color: 'var(--color-accent)', fontWeight: '700' }}>{learnedStats.kanji} / {stats.kanji || 0} chữ</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill" style={{ background: 'var(--color-accent)', width: `${stats.kanji ? Math.min(100, (learnedStats.kanji / stats.kanji) * 100) : 0}%` }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cột phải: Thống kê & Phím tắt */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Panel Phím tắt nhanh */}
                    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '700', marginBottom: '6px' }}>Lối tắt học tập</h3>
                        
                        <button className="btn btn-secondary" onClick={() => setCurrentTab('vocab')} style={{ justifyContent: 'flex-start', width: '100%' }}>
                            <span style={{ fontSize: '18px' }}>📖</span> Kho từ vựng & Flashcards
                        </button>
                        
                        <button className="btn btn-secondary" onClick={() => setCurrentTab('kanji')} style={{ justifyContent: 'flex-start', width: '100%' }}>
                            <span style={{ fontSize: '18px' }}>⛩️</span> Học Kanji & Luyện viết nét
                        </button>
                        
                        <button className="btn btn-secondary" onClick={() => setCurrentTab('grammar')} style={{ justifyContent: 'flex-start', width: '100%' }}>
                            <span style={{ fontSize: '18px' }}>📐</span> Tra cứu mẫu ngữ pháp
                        </button>
                        
                        <button className="btn btn-primary" onClick={() => setCurrentTab('exams')} style={{ justifyContent: 'center', width: '100%' }}>
                            <span style={{ fontSize: '16px' }}>📝</span> Vào phòng Thi Thử Mock Exam
                        </button>
                    </div>

                    {/* Thống kê học liệu toàn hệ thống */}
                    <div className="card" style={{ padding: '20px' }}>
                        <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '700', marginBottom: '14px' }}>Tài nguyên Cấp {selectedLevel}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '8px' }}>
                                <span>📚 Bài đọc hiểu:</span>
                                <strong style={{ color: '#fff' }}>{stats.reading || 0} bài</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '8px' }}>
                                <span>🎧 Bài nghe hiểu:</span>
                                <strong style={{ color: '#fff' }}>{stats.listening || 0} bài</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '4px' }}>
                                <span>📝 Đề thi thử JLPT:</span>
                                <strong style={{ color: '#fff' }}>{stats.exams || 0} bộ đề</strong>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Dashboard
