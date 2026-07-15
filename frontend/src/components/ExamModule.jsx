import { useState, useEffect, useRef } from 'react'

function ExamModule({ 
    selectedLevel, 
    vocabList = [], 
    kanjiList = [], 
    grammarList = [], 
    readingList = [], 
    listeningList = [],
    apiExamsUrl = 'http://localhost:8080/api/admin/exams'
}) {
    const [exams, setExams] = useState([])
    const [loadingExams, setLoadingExams] = useState(false)
    const [selectedExam, setSelectedExam] = useState(null)
    
    // Custom Configuration States
    const [examType, setExamType] = useState('full') // 'full' | 'vocab' | 'kanji' | 'grammar'
    const [numQuestions, setNumQuestions] = useState(10) // default 10 questions
    const [customDuration, setCustomDuration] = useState(15) // default 15 minutes

    // Testing state
    const [isTesting, setIsTesting] = useState(false)
    const [questions, setQuestions] = useState([])
    const [currentQIndex, setCurrentQIndex] = useState(0)
    const [answers, setAnswers] = useState({}) // { questionIndex: selectedOptionText }
    const [timeLeft, setTimeLeft] = useState(0) // seconds
    const timerRef = useRef(null)

    // Results state
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [score, setScore] = useState(0)
    const confettiCanvasRef = useRef(null)
    const confettiAnimationId = useRef(null)

    // Fetch exams list
    useEffect(() => {
        const fetchExams = async () => {
            setLoadingExams(true)
            try {
                const res = await fetch(apiExamsUrl)
                if (res.ok) {
                    const data = await res.json()
                    // Filter exams matching selected level
                    const filtered = Array.isArray(data) 
                        ? data.filter(e => Number(e.levelId || e.levelID) === Number(selectedLevel)) 
                        : []
                    setExams(filtered)
                }
            } catch (err) {
                console.error("Lỗi tải đề thi:", err)
            }
            setLoadingExams(false)
        }
        fetchExams()
    }, [selectedLevel])

    // Countdown Timer logic
    useEffect(() => {
        if (isTesting && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current)
                        handleSubmit(true) // Auto submit on timeout
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current)
        }
    }, [isTesting, timeLeft])

    // Clean up animation on unmount
    useEffect(() => {
        return () => {
            if (confettiAnimationId.current) cancelAnimationFrame(confettiAnimationId.current)
        }
    }, [])

    // Shuffle helper
    const shuffleArray = (array) => {
        const arr = [...array]
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]]
        }
        return arr
    }

    // Dynamic question synthesis based on DB records and custom config
    const startExam = (examName, isOfficialConfigured = false, officialDuration = 15) => {
        setIsTesting(true)
        setIsSubmitted(false)
        setAnswers({})
        setCurrentQIndex(0)
        
        // Define duration
        const durationInMinutes = isOfficialConfigured ? officialDuration : customDuration
        setTimeLeft(durationInMinutes * 60)

        // Filter lists to only use current JLPT Level
        const levelVocab = vocabList.filter(v => Number(v.jlptLevelID || v.jlptLevelId) === Number(selectedLevel))
        const levelKanji = kanjiList.filter(k => Number(k.jlptLevelID || k.jlptLevelId) === Number(selectedLevel))
        const levelGrammar = grammarList.filter(g => Number(g.jlptLevelID || g.jlptLevelId) === Number(selectedLevel))
        const levelReading = readingList.filter(r => Number(r.levelId || r.levelID) === Number(selectedLevel))

        const tempQuestions = []

        // Shufflers
        const shuffledVocab = shuffleArray(levelVocab)
        const shuffledKanji = shuffleArray(levelKanji)
        const shuffledGrammar = shuffleArray(levelGrammar)

        // Helper to get random distractors
        const getDistractors = (pool, correctValue, field, count = 3) => {
            const uniques = Array.from(new Set(pool.map(p => p[field]).filter(v => v !== correctValue)))
            const shuffled = shuffleArray(uniques)
            return shuffled.slice(0, count)
        }

        // Generator helpers
        const makeVocabQuestion = (item, idx) => {
            const qType = idx % 2 === 0 ? 'vocab_reading' : 'vocab_meaning'
            if (qType === 'vocab_reading') {
                const distractors = getDistractors(levelVocab, item.reading, 'reading')
                while (distractors.length < 3) distractors.push("Cách đọc khác " + (distractors.length + 1))
                const options = shuffleArray([item.reading, ...distractors])
                return {
                    type: 'Từ Vựng',
                    title: `Từ vựng "${item.word}" có cách đọc (Hiragana) là gì?`,
                    options,
                    correctAnswer: item.reading,
                    explanation: `Từ "${item.word}" đọc là "${item.reading}" có nghĩa là "${item.meaning}".`
                }
            } else {
                const distractors = getDistractors(levelVocab, item.meaning, 'meaning')
                while (distractors.length < 3) distractors.push("Ý nghĩa giả lập " + (distractors.length + 1))
                const options = shuffleArray([item.meaning, ...distractors])
                return {
                    type: 'Từ Vựng',
                    title: `Từ vựng "${item.word}" (${item.reading}) mang ý nghĩa nào sau đây?`,
                    options,
                    correctAnswer: item.meaning,
                    explanation: `Từ "${item.word}" mang nghĩa là "${item.meaning}".`
                }
            }
        }

        const makeKanjiQuestion = (item, idx) => {
            const qType = idx % 2 === 0 ? 'kanji_meaning' : 'kanji_read'
            if (qType === 'kanji_meaning') {
                const distractors = getDistractors(levelKanji, item.meaning, 'meaning')
                while (distractors.length < 3) distractors.push("Nghĩa Hán Việt khác " + (distractors.length + 1))
                const options = shuffleArray([item.meaning, ...distractors])
                return {
                    type: 'Chữ Kanji',
                    title: `Chữ Kanji "${item.character}" có âm Hán Việt mang nghĩa là gì?`,
                    options,
                    correctAnswer: item.meaning,
                    explanation: `Chữ Hán "${item.character}" nghĩa Hán Việt là "${item.meaning}".`
                }
            } else {
                const kunOnyomi = item.kunyomi || item.onyomi || '—'
                const distractors = getDistractors(levelKanji, kunOnyomi, 'kunyomi')
                while (distractors.length < 3) distractors.push("Âm đọc khác " + (distractors.length + 1))
                const options = shuffleArray([kunOnyomi, ...distractors])
                return {
                    type: 'Chữ Kanji',
                    title: `Cách đọc Kunyomi/Onyomi của chữ Kanji "${item.character}" (${item.meaning}) là gì?`,
                    options,
                    correctAnswer: kunOnyomi,
                    explanation: `Chữ Kanji "${item.character}" có âm đọc phù hợp là "${kunOnyomi}".`
                }
            }
        }

        const makeGrammarQuestion = (item) => {
            const distractors = getDistractors(levelGrammar, item.pattern, 'pattern')
            while (distractors.length < 3) distractors.push("Mẫu câu giả lập " + (distractors.length + 1))
            const options = shuffleArray([item.pattern, ...distractors])
            return {
                type: 'Ngữ Pháp',
                title: `Chọn cấu trúc ngữ pháp tương thích mang ý nghĩa "${item.meaning}": \n"Ví dụ: [ ... ]"`,
                options,
                correctAnswer: item.pattern,
                explanation: `Cấu trúc "${item.pattern}" có ý nghĩa "${item.meaning}". Giải thích: ${item.explanation}`
            }
        }

        // BUILD QUESTION SET BY TYPE
        if (examType === 'vocab') {
            const selectCount = Math.min(numQuestions, shuffledVocab.length)
            for (let i = 0; i < selectCount; i++) {
                tempQuestions.push(makeVocabQuestion(shuffledVocab[i], i))
            }
        } else if (examType === 'kanji') {
            const selectCount = Math.min(numQuestions, shuffledKanji.length)
            for (let i = 0; i < selectCount; i++) {
                tempQuestions.push(makeKanjiQuestion(shuffledKanji[i], i))
            }
        } else if (examType === 'grammar') {
            const selectCount = Math.min(numQuestions, shuffledGrammar.length)
            for (let i = 0; i < selectCount; i++) {
                tempQuestions.push(makeGrammarQuestion(shuffledGrammar[i]))
            }
        } else {
            // COMPREHENSIVE (TỔNG HỢP) MIX - divide count between skills
            const portion = Math.ceil(numQuestions / 3)
            
            // Vocab portion
            const vCount = Math.min(portion, shuffledVocab.length)
            for (let i = 0; i < vCount; i++) {
                tempQuestions.push(makeVocabQuestion(shuffledVocab[i], i))
            }
            // Kanji portion
            const kCount = Math.min(portion, shuffledKanji.length)
            for (let i = 0; i < kCount; i++) {
                tempQuestions.push(makeKanjiQuestion(shuffledKanji[i], i))
            }
            // Grammar portion
            const gCount = Math.min(numQuestions - tempQuestions.length, shuffledGrammar.length)
            for (let i = 0; i < gCount; i++) {
                tempQuestions.push(makeGrammarQuestion(shuffledGrammar[i]))
            }
        }

        // Add 1 Reading comprehension question if total questions fits and list has items
        if (examType === 'full' && levelReading.length >= 1 && tempQuestions.length > 3) {
            const item = shuffleArray(levelReading)[0]
            const options = shuffleArray([
                "Đúng, nội dung đoạn văn mô tả hợp lý.",
                "Sai, bài đọc có nội dung tương phản ý kiến này.",
                "Không đề cập thông tin này trong bài đọc.",
                "Đoạn văn hướng tới nội dung khác."
            ])
            tempQuestions.push({
                type: 'Đọc Hiểu',
                title: `Đọc đoạn văn sau và chọn nhận định hợp lý nhất:\n\n${item.content.substring(0, 320)}...`,
                options,
                correctAnswer: options[0],
                explanation: `Bài đọc "${item.title}" yêu cầu người học phân tích chi tiết ý nghĩa ngữ cảnh.`
            })
        }

        // Fallback in case databases are empty
        if (tempQuestions.length === 0) {
            tempQuestions.push({
                type: 'Hệ Thống',
                title: `Từ vựng 日本語 (Nihongo) có nghĩa là gì?`,
                options: ["Tiếng Hàn", "Tiếng Anh", "Tiếng Nhật", "Tiếng Trung"],
                correctAnswer: "Tiếng Nhật",
                explanation: "日本語 có nghĩa là Tiếng Nhật."
            })
            tempQuestions.push({
                type: 'Hệ Thống',
                title: `Chữ Kanji "人" có âm Hán Việt là gì?`,
                options: ["Nhân (Người)", "Mộc (Cây)", "Khẩu (Miệng)", "Nhật (Ngày)"],
                correctAnswer: "Nhân (Người)",
                explanation: "人 có âm Hán Việt là Nhân, nghĩa là con người."
            })
        }

        // Adjust final length to match numQuestions if needed (truncate excess)
        const finalQuestions = tempQuestions.slice(0, numQuestions)
        setQuestions(finalQuestions)
        setSelectedExam({ name: examName })
    }

    // Submit test
    const handleSubmit = (isAuto = false) => {
        if (timerRef.current) clearInterval(timerRef.current)
        setIsTesting(false)
        setIsSubmitted(true)

        // Calculate score
        let correctCount = 0
        questions.forEach((q, idx) => {
            if (answers[idx] === q.correctAnswer) {
                correctCount++
            }
        })
        const pct = Math.round((correctCount / questions.length) * 100)
        setScore(pct)

        // Save to score history
        const testScores = JSON.parse(localStorage.getItem('nihongo_test_history') || '[]')
        testScores.push({
            examName: selectedExam?.name || "Luyện đề thi thử",
            level: selectedLevel,
            score: pct,
            correct: `${correctCount}/${questions.length}`,
            date: new Date().toLocaleDateString()
        })
        localStorage.setItem('nihongo_test_history', JSON.stringify(testScores))

        // Trigger confetti celebration if pass (>50%)
        if (pct >= 50) {
            setTimeout(() => triggerConfetti(), 100)
        }
    }

    // Confetti Animation Pad on HTML5 Canvas
    const triggerConfetti = () => {
        const canvas = confettiCanvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        canvas.width = canvas.parentElement.clientWidth
        canvas.height = 300

        const colors = ['#6366f1', '#06b6d4', '#f43f5e', '#10b981', '#f59e0b']
        const particles = Array.from({ length: 80 }).map(() => ({
            x: Math.random() * canvas.width,
            y: Math.random() * -50,
            r: Math.random() * 6 + 4,
            d: Math.random() * canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltAngleIncremental: Math.random() * 0.07 + 0.02,
            tiltAngle: 0
        }))

        let frame = 0
        const animate = () => {
            if (frame > 180) {
                ctx.clearRect(0, 0, canvas.width, canvas.height)
                return
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            
            particles.forEach((p) => {
                p.y += (Math.cos(p.tiltAngle) + 3 + p.r / 2) / 2
                p.x += Math.sin(p.tiltAngle)
                p.tiltAngle += p.tiltAngleIncremental
                
                ctx.beginPath()
                ctx.lineWidth = p.r
                ctx.strokeStyle = p.color
                ctx.moveTo(p.x + p.r + p.tilt, p.y)
                ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r)
                ctx.stroke()
            })

            frame++
            confettiAnimationId.current = requestAnimationFrame(animate)
        }
        animate()
    }

    // Format remaining seconds as MM:SS
    const formatTime = (secs) => {
        const m = Math.floor(secs / 60)
        const s = secs % 60
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    }

    return (
        <div>
            {/* PHÒNG THI MỞ (ĐANG LÀM BÀI) */}
            {isTesting && (
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="exam-header">
                        <div>
                            <span style={{ fontSize: '12px', background: 'var(--color-primary)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                                JLPT N{selectedLevel}
                            </span>
                            <h2 style={{ color: '#fff', fontSize: '18px', display: 'inline-block', marginLeft: '10px' }}>
                                {selectedExam?.name}
                            </h2>
                        </div>
                        <div className="exam-timer">
                            ⏱️ {formatTime(timeLeft)}
                        </div>
                    </div>

                    <div className="layout-grid" style={{ gridTemplateColumns: '1fr 280px' }}>
                        {/* Cột trái: Nội dung câu hỏi */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ background: '#121824', padding: '20px', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                                <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-secondary)', letterSpacing: '1px', fontWeight: 'bold' }}>
                                    Câu hỏi {currentQIndex + 1} / {questions.length} • Phân môn: {questions[currentQIndex]?.type}
                                </span>
                                <h3 className="jp-text" style={{ color: '#fff', fontSize: '17px', marginTop: '8px', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                    {questions[currentQIndex]?.title}
                                </h3>
                            </div>

                            {/* Options */}
                            <div>
                                {questions[currentQIndex]?.options.map((opt, oIdx) => {
                                    const isSelected = answers[currentQIndex] === opt
                                    return (
                                        <div 
                                            key={oIdx}
                                            onClick={() => setAnswers({ ...answers, [currentQIndex]: opt })}
                                            className={`quiz-option ${isSelected ? 'selected' : ''}`}
                                        >
                                            <span style={{ 
                                                width: '24px', 
                                                height: '24px', 
                                                borderRadius: '50%', 
                                                border: '2px solid',
                                                borderColor: isSelected ? 'var(--color-primary-light)' : 'var(--color-border)',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                fontSize: '12px',
                                                fontWeight: 'bold'
                                            }}>
                                                {String.fromCharCode(65 + oIdx)}
                                            </span>
                                            <span className="jp-text">{opt}</span>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* Buttons chuyển câu hỏi */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                                <button 
                                    className="btn btn-secondary"
                                    disabled={currentQIndex === 0}
                                    onClick={() => setCurrentQIndex(prev => prev - 1)}
                                >
                                    ⬅️ Câu trước
                                </button>
                                
                                {currentQIndex < questions.length - 1 ? (
                                    <button 
                                        className="btn btn-secondary"
                                        onClick={() => setCurrentQIndex(prev => prev + 1)}
                                    >
                                        Câu tiếp theo ➡️
                                    </button>
                                ) : (
                                    <button 
                                        className="btn btn-accent"
                                        onClick={() => {
                                            if (window.confirm("Bạn có chắc chắn muốn nộp bài thi thử này không?")) {
                                                handleSubmit()
                                            }
                                        }}
                                    >
                                        💾 Nộp Bài Thi
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Cột phải: Bảng điều hướng câu hỏi */}
                        <div className="exam-sidebar">
                            <h4 style={{ color: '#fff', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Tiến độ làm bài</h4>
                            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                                Đã trả lời: {Object.keys(answers).length} / {questions.length} câu
                            </p>
                            <div className="question-nav">
                                {questions.map((_, qIdx) => {
                                    const isCurrent = currentQIndex === qIdx
                                    const isAnswered = answers[qIdx] !== undefined
                                    return (
                                        <button
                                            key={qIdx}
                                            onClick={() => setCurrentQIndex(qIdx)}
                                            className={`q-nav-btn ${isCurrent ? 'current' : ''} ${isAnswered ? 'answered' : ''}`}
                                        >
                                            {qIdx + 1}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* BẢNG KẾT QUẢ ĐIỂM THI (KHI ĐÃ NỘP BÀI) */}
            {isSubmitted && (
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
                    <canvas ref={confettiCanvasRef} style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', width: '100%' }} />

                    <div style={{ textAlign: 'center', padding: '20px 0' }}>
                        <span style={{ fontSize: '60px' }}>{score >= 50 ? '🎉' : '💔'}</span>
                        <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: '900', marginTop: '10px' }}>
                            {score >= 50 ? 'Chúc mừng! Bạn đã ĐỖ kỳ thi thử!' : 'Cố gắng lên! Kết quả chưa đạt kỳ vọng.'}
                        </h2>
                        
                        <div style={{ display: 'inline-flex', flexDirection: 'column', background: '#121824', padding: '20px 40px', borderRadius: '16px', margin: '20px 0', border: '1px solid var(--color-border)' }}>
                            <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Điểm số đạt được</span>
                            <span style={{ fontSize: '48px', fontWeight: '900', color: score >= 50 ? 'var(--color-success)' : 'var(--color-accent)' }}>
                                {score}%
                            </span>
                            <span style={{ fontSize: '14px', color: 'var(--color-text-light)', marginTop: '4px' }}>
                                Trả lời đúng: {questions.filter((q, i) => answers[i] === q.correctAnswer).length} / {questions.length} câu
                            </span>
                        </div>

                        <div>
                            <button className="btn btn-primary" onClick={() => { setIsSubmitted(false); setSelectedExam(null) }}>
                                🔄 Làm Đề Thi Khác
                            </button>
                        </div>
                    </div>

                    {/* Chi tiết đáp án từng câu hỏi */}
                    <div>
                        <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '16px', fontWeight: '700' }}>Phân tích đáp án chi tiết:</h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {questions.map((q, idx) => {
                                const selected = answers[idx]
                                const isCorrect = selected === q.correctAnswer
                                return (
                                    <div key={idx} style={{ background: '#121824', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '20px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>
                                                Câu {idx + 1} • {q.type}
                                            </span>
                                            <span style={{ fontSize: '13px', fontWeight: 'bold', color: isCorrect ? 'var(--color-success)' : 'var(--color-accent)' }}>
                                                {isCorrect ? '✓ Trả lời Đúng' : '✗ Trả lời Sai'}
                                            </span>
                                        </div>
                                        <p className="jp-text" style={{ color: '#fff', fontSize: '15px', marginTop: '6px', whiteSpace: 'pre-wrap' }}>{q.title}</p>
                                        
                                        <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <div style={{ fontSize: '13px', color: 'var(--color-text-light)', padding: '8px 12px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '6px' }}>
                                                🎯 <strong>Đáp án đúng:</strong> {q.correctAnswer}
                                            </div>
                                            {!isCorrect && (
                                                <div style={{ fontSize: '13px', color: 'var(--color-text-light)', padding: '8px 12px', background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', borderRadius: '6px' }}>
                                                    ❌ <strong>Lựa chọn của bạn:</strong> {selected || 'Không chọn'}
                                                </div>
                                            )}
                                        </div>

                                        {q.explanation && (
                                            <p style={{ color: 'var(--color-text-muted)', fontSize: '12px', marginTop: '10px', fontStyle: 'italic' }}>
                                                💡 <strong>Giải nghĩa:</strong> {q.explanation}
                                            </p>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* BẢNG CHỌN ĐỀ THI VÀ TÙY CHỈNH CẤU HÌNH PHÒNG THI */}
            {!isTesting && !isSubmitted && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="card">
                        <h2 style={{ color: '#fff', fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>
                            🎯 Phòng thi ảo JLPT N{selectedLevel}
                        </h2>
                        <p style={{ fontSize: '14px', color: 'var(--color-text-body)' }}>
                            Hệ thống tự động đồng bộ hóa học liệu từ cơ sở dữ liệu để tạo phòng thi. Bạn có thể chọn thi trắc nghiệm tổng hợp hoặc tập trung củng cố kiến thức theo từng phân loại (Từ vựng, Hán tự, Ngữ pháp) riêng biệt với số lượng câu hỏi và thời gian tự điều chỉnh.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                        
                        {/* Panel 1: Tùy chỉnh Cấu hình Đề thi */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '700', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px', marginBottom: '4px' }}>
                                ⚙️ Tự cấu hình bài kiểm tra:
                            </h3>

                            {/* 1. Chọn loại bài */}
                            <div>
                                <label style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                    Phân môn thi:
                                </label>
                                <select 
                                    value={examType} 
                                    onChange={(e) => setExamType(e.target.value)}
                                    style={{ width: '100%', padding: '10px', background: '#121824', border: '1px solid var(--color-border)', color: '#fff', borderRadius: '8px', outline: 'none' }}
                                >
                                    <option value="full">Tổng hợp (Từ vựng + Kanji + Ngữ pháp + Đọc hiểu)</option>
                                    <option value="vocab">Chỉ Từ vựng (Vocabulary Only)</option>
                                    <option value="kanji">Chỉ chữ Kanji (Kanji Only)</option>
                                    <option value="grammar">Chỉ Ngữ pháp (Grammar Only)</option>
                                </select>
                            </div>

                            {/* 2. Chọn số lượng câu */}
                            <div>
                                <label style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                    Số lượng câu hỏi:
                                </label>
                                <select 
                                    value={numQuestions} 
                                    onChange={(e) => setNumQuestions(Number(e.target.value))}
                                    style={{ width: '100%', padding: '10px', background: '#121824', border: '1px solid var(--color-border)', color: '#fff', borderRadius: '8px', outline: 'none' }}
                                >
                                    <option value={5}>5 câu (Trắc nghiệm nhanh)</option>
                                    <option value={10}>10 câu (Tiêu chuẩn)</option>
                                    <option value={15}>15 câu (Luyện tập sâu)</option>
                                    <option value={20}>20 câu (Toàn diện)</option>
                                    <option value={30}>30 câu (Mô phỏng đề thi lớn)</option>
                                </select>
                            </div>

                            {/* 3. Thời gian */}
                            <div>
                                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>
                                    <span>Thời gian làm bài:</span>
                                    <span style={{ color: 'var(--color-primary-light)' }}>{customDuration} phút</span>
                                </label>
                                <input 
                                    type="range" 
                                    min={2} 
                                    max={90} 
                                    step={1}
                                    value={customDuration} 
                                    onChange={(e) => setCustomDuration(Number(e.target.value))}
                                    style={{ width: '100%', accentColor: 'var(--color-primary)', cursor: 'pointer' }}
                                />
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                                    <span>2 phút</span>
                                    <span>45 phút</span>
                                    <span>90 phút</span>
                                </div>
                            </div>

                            <button 
                                className="btn btn-primary" 
                                style={{ justifyContent: 'center', padding: '12px', marginTop: '6px' }}
                                onClick={() => startExam(`Đề cấu hình cá nhân (Thi ${examType === 'full' ? 'Tổng hợp' : examType === 'vocab' ? 'Từ vựng' : examType === 'kanji' ? 'Kanji' : 'Ngữ pháp'})`, false)}
                            >
                                ⚡ Bắt Đầu Kiểm Tra Theo Cấu Hình
                            </button>
                        </div>

                        {/* Panel 2: Đề Thi Thử Chính Thức từ Admin */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '700', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px', marginBottom: '4px' }}>
                                📋 Đề thi thử chính thức JLPT N{selectedLevel}:
                            </h3>

                            {loadingExams && <p className="animate-pulse" style={{ color: 'var(--color-text-muted)' }}>Đang tải danh sách đề thi...</p>}
                            
                            {!loadingExams && exams.length === 0 && (
                                <div style={{ textAlign: 'center', padding: '30px', background: 'rgba(21, 27, 44, 0.3)', border: '1px dashed var(--color-border)', borderRadius: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
                                    <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                                        Chưa có cấu hình đề thi thử chính thức nào từ hệ thống admin. Hãy sử dụng bảng cấu hình bên trái để tạo phòng thi.
                                    </p>
                                </div>
                            )}

                            {!loadingExams && exams.length > 0 && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '240px' }}>
                                    {exams.map((exam) => (
                                        <div 
                                            key={exam.examId || exam.examID} 
                                            style={{ 
                                                display: 'flex', 
                                                justifyContent: 'space-between', 
                                                alignItems: 'center', 
                                                background: '#121824', 
                                                border: '1px solid var(--color-border)', 
                                                borderRadius: '10px', 
                                                padding: '12px 16px' 
                                            }}
                                        >
                                            <div>
                                                <strong style={{ color: '#fff', fontSize: '14px' }}>{exam.name}</strong>
                                                <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                                                    Thời gian làm bài: {exam.duration} phút
                                                </p>
                                            </div>
                                            <button 
                                                className="btn btn-primary" 
                                                style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '6px' }}
                                                onClick={() => startExam(exam.name, true, exam.duration)}
                                            >
                                                Thi ✍️
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                    
                    {/* Lịch sử thi của Local Storage */}
                    {localStorage.getItem('nihongo_test_history') && (
                        <div className="card">
                            <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Lịch sử kết quả làm bài của bạn:</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {JSON.parse(localStorage.getItem('nihongo_test_history')).slice(-4).reverse().map((h, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', background: 'rgba(21, 27, 44, 0.4)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(34, 48, 73, 0.4)' }}>
                                        <span>📅 {h.date} - <strong>{h.examName}</strong></span>
                                        <span style={{ fontWeight: 'bold', color: h.score >= 50 ? 'var(--color-success)' : 'var(--color-accent)' }}>
                                            Đúng {h.correct} ({h.score}%) • {h.score >= 50 ? 'ĐỖ' : 'TRƯỢT'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default ExamModule
