import { useState, useEffect } from 'react'

function Dashboard({ 
    stats = {}, 
    selectedLevel, 
    setCurrentTab 
}) {
    const [streak, setStreak] = useState(0)
    const [learnedStats, setLearnedStats] = useState({ vocab: 0, kanji: 0, grammar: 0 })

    const proverbs = [
        { jp: "継続は力なり", reading: "けいぞくはちからなり (Keizoku wa chikara nari)", vi: "Kiên trì chính là sức mạnh. Hành trình vạn dặm bắt đầu từ một bước chân." },
        { jp: "七転び八起き", reading: "ななころびやおき (Nana korobi ya oki)", vi: "Ngã bảy lần, đứng dậy tám lần. Thất bại là mẹ của thành công." },
        { jp: "習うより慣れよ", reading: "ならうよりなれよ (Narau yori nareyo)", vi: "Trăm hay không bằng tay quen. Thực hành nhiều sẽ thành kỹ năng." },
        { jp: "一生懸命", reading: "いっしょうけんめい (Isshoukenmei)", vi: "Cố gắng hết sức mình. Nỗ lực hết khả năng trong từng mục tiêu học tập." }
    ]

    const [randomProverb, setRandomProverb] = useState(proverbs[0])

    useEffect(() => {
        // Load streak from localStorage
        const storedStreak = localStorage.getItem('nihongo_streak')
        if (storedStreak) {
            setStreak(parseInt(storedStreak, 10))
        } else {
            localStorage.setItem('nihongo_streak', '3') // Give a default welcome streak of 3
            setStreak(3)
        }

        // Load learned counts
        const vocabHistory = JSON.parse(localStorage.getItem('learned_vocab') || '[]')
        const kanjiHistory = JSON.parse(localStorage.getItem('learned_kanji') || '[]')
        const grammarHistory = JSON.parse(localStorage.getItem('learned_grammar') || '[]')
        
        setLearnedStats({
            vocab: vocabHistory.length,
            kanji: kanjiHistory.length,
            grammar: grammarHistory.length
        })

        // Pick a random proverb
        const idx = Math.floor(Math.random() * proverbs.length)
        setRandomProverb(proverbs[idx])
    }, [selectedLevel])

    const incrementStreak = () => {
        const newStreak = streak + 1
        setStreak(newStreak)
        localStorage.setItem('nihongo_streak', String(newStreak))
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
