import { useEffect, useState } from 'react'
import Dashboard from './Dashboard'
import ReadingModule from './ReadingModule'
import ListeningModule from './ListeningModule'
import VocabModule from './VocabModule'
import GrammarModule from './GrammarModule'
import KanjiModule from './KanjiModule'
import ExamModule from './ExamModule'
import SRSModule from './SRSModule'
import LibraryModule from './LibraryModule'

// Backend endpoints setup
const API_READING = 'http://localhost:8080/api/admin/reading'
const API_LISTENING = 'http://localhost:8080/api/admin/listening'
const API_VOCAB = 'http://localhost:8080/api/admin/vocabularies'
const API_GRAMMAR = 'http://localhost:8080/api/admin/grammars'
const API_KANJI = 'http://localhost:8080/api/admin/kanjis'
const API_TOPIC = 'http://localhost:8080/api/admin/topics'

function UserLearningApp() {
    const [currentTab, setCurrentTab] = useState('dashboard')
    const [selectedLevel, setSelectedLevel] = useState(3) // Default to N3
    
    // Databases
    const [vocabList, setVocabList] = useState([])
    const [grammarList, setGrammarList] = useState([])
    const [kanjiList, setKanjiList] = useState([])
    const [readingList, setReadingList] = useState([])
    const [listeningList, setListeningList] = useState([])
    const [topicsList, setTopicsList] = useState([])
    
    const [loading, setLoading] = useState(false)
    const [searchKeyword, setSearchKeyword] = useState('')
    const [userSrsMap, setUserSrsMap] = useState({ VOCABULARY: {}, KANJI: {}, GRAMMAR: {} })

    const fetchUserSrsMap = async () => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId
        if (!userId) return

        try {
            const res = await fetch(`http://localhost:8080/api/srs/user-srs?userID=${userId}`)
            if (res.ok) {
                const data = await res.json()
                setUserSrsMap(data)
            }
        } catch (error) {
            console.error("Lỗi lấy danh sách SRS người dùng:", error)
        }
    }

    const handleAddToSrs = async (itemType, itemID) => {
        const user = JSON.parse(localStorage.getItem('nihongo_user') || '{}')
        const userId = user.userID || user.userId
        if (!userId) {
            alert("Vui lòng đăng nhập để lưu tiến độ ôn tập.")
            return
        }

        try {
            const res = await fetch('http://localhost:8080/api/srs/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userID: userId,
                    itemType: itemType,
                    itemID: itemID
                })
            })
            if (res.ok) {
                await fetchUserSrsMap()
            } else {
                const err = await res.json()
                alert(err.message || "Không thể thêm vào SRS.")
            }
        } catch (error) {
            console.error("Lỗi thêm vào SRS:", error)
        }
    }

    const handleReviewSrs = async (srsID, rating) => {
        try {
            const res = await fetch('http://localhost:8080/api/srs/review', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    srsID: srsID,
                    rating: rating
                })
            })
            if (res.ok) {
                await fetchUserSrsMap()
            } else {
                alert("Lỗi lưu kết quả ôn tập.")
            }
        } catch (error) {
            console.error("Lỗi gửi review:", error)
        }
    }

    // Fetch all learning data
    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true)
            try {
                // Fetch all endpoints concurrently
                const [resReading, resListening, resVocab, resGrammar, resKanji, resTopic] = await Promise.all([
                    fetch(API_READING),
                    fetch(API_LISTENING),
                    fetch(API_VOCAB),
                    fetch(API_GRAMMAR),
                    fetch(API_KANJI),
                    fetch(API_TOPIC)
                ])

                const dReading = resReading.ok ? await resReading.json() : []
                const dListening = resListening.ok ? await resListening.json() : []
                const dVocab = resVocab.ok ? await resVocab.json() : []
                const dGrammar = resGrammar.ok ? await resGrammar.json() : []
                const dKanji = resKanji.ok ? await resKanji.json() : []
                const dTopic = resTopic.ok ? await resTopic.json() : []

                setReadingList(Array.isArray(dReading) ? dReading : [])
                setListeningList(Array.isArray(dListening) ? dListening : [])
                setVocabList(Array.isArray(dVocab) ? dVocab : [])
                setGrammarList(Array.isArray(dGrammar) ? dGrammar : [])
                setKanjiList(Array.isArray(dKanji) ? dKanji : [])
                setTopicsList(Array.isArray(dTopic) ? dTopic : [])

                await fetchUserSrsMap()
            } catch (error) {
                console.error("Lỗi nạp dữ liệu từ backend:", error)
            }
            setLoading(false)
        }
        fetchAllData()
    }, [currentTab]) // fetch updated userSrsMap if tab is clicked

    // Reset search keyword on tab change
    useEffect(() => {
        setSearchKeyword('')
    }, [currentTab])

    // Filtered lists for the active level
    const vocabFiltered = vocabList.filter(v => Number(v.jlptLevelID || v.jlptLevelId) === Number(selectedLevel))
    const grammarFiltered = grammarList.filter(g => Number(g.jlptLevelID || g.jlptLevelId) === Number(selectedLevel))
    const kanjiFiltered = kanjiList.filter(k => Number(k.jlptLevelID || k.jlptLevelId) === Number(selectedLevel))
    const readingFiltered = readingList.filter(r => Number(r.levelId || r.levelID) === Number(selectedLevel))
    const listeningFiltered = listeningList.filter(l => Number(l.levelId || l.levelID) === Number(selectedLevel))
    const topicsFiltered = topicsList.filter(t => Number(t.jlptLevelID || t.jlptLevelId) === Number(selectedLevel))

    const stats = {
        vocab: vocabFiltered.length,
        grammar: grammarFiltered.length,
        kanji: kanjiFiltered.length,
        reading: readingFiltered.length,
        listening: listeningFiltered.length
    }

    return (
        <div style={{ fontFamily: 'var(--font-primary), sans-serif' }}>
            
            {/* Thanh điều hướng Cấp độ JLPT Toàn cục */}
            <div className="top-nav">
                <div className="brand-title">
                    <span style={{ fontSize: '28px' }}>🚀</span> NihongoBoost Hub
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '600' }}>CẤP ĐỘ JLPT:</span>
                    <div className="level-selector">
                        {[5, 4, 3, 2, 1].map(lvl => (
                            <button
                                key={lvl}
                                onClick={() => setSelectedLevel(lvl)}
                                className={`level-btn ${selectedLevel === lvl ? 'active' : ''}`}
                            >
                                N{lvl}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Menu chuyển TAB phân hệ */}
            <div className="tab-menu">
                <button 
                    onClick={() => setCurrentTab('dashboard')} 
                    className={`tab-btn ${currentTab === 'dashboard' ? 'active' : ''}`}
                >
                    📊 Trang Chủ
                </button>
                <button 
                    onClick={() => setCurrentTab('srs')} 
                    className={`tab-btn ${currentTab === 'srs' ? 'active' : ''}`}
                >
                    🧠 Ôn Tập SRS
                </button>
                <button 
                    onClick={() => setCurrentTab('vocab')} 
                    className={`tab-btn ${currentTab === 'vocab' ? 'active' : ''}`}
                >
                    📖 Từ Vựng
                </button>
                <button 
                    onClick={() => setCurrentTab('grammar')} 
                    className={`tab-btn ${currentTab === 'grammar' ? 'active' : ''}`}
                >
                    📐 Ngữ Pháp
                </button>
                <button 
                    onClick={() => setCurrentTab('kanji')} 
                    className={`tab-btn ${currentTab === 'kanji' ? 'active' : ''}`}
                >
                    ⛩️ Chữ Kanji
                </button>
                <button 
                    onClick={() => setCurrentTab('reading')} 
                    className={`tab-btn ${currentTab === 'reading' ? 'active' : ''}`}
                >
                    📚 Đọc Hiểu
                </button>
                <button 
                    onClick={() => setCurrentTab('listening')} 
                    className={`tab-btn ${currentTab === 'listening' ? 'active' : ''}`}
                >
                    🎧 Nghe Hiểu
                </button>
                <button 
                    onClick={() => setCurrentTab('exams')} 
                    className={`tab-btn ${currentTab === 'exams' ? 'active' : ''}`}
                >
                    📝 Phòng Thi Thử
                </button>
                <button 
                    onClick={() => setCurrentTab('library')} 
                    className={`tab-btn ${currentTab === 'library' ? 'active' : ''}`}
                >
                    📚 Thư viện
                </button>
            </div>

            {/* Vùng hiển thị phân hệ tương ứng */}
            <div style={{ marginTop: '10px' }}>
                {currentTab === 'dashboard' && (
                    <Dashboard 
                        stats={stats} 
                        selectedLevel={selectedLevel} 
                        setCurrentTab={setCurrentTab} 
                    />
                )}
                {currentTab === 'srs' && (
                    <SRSModule />
                )}
                {currentTab === 'vocab' && (
                    <VocabModule 
                        dataList={vocabFiltered} 
                        topicsList={topicsFiltered}
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
                        userSrsMap={userSrsMap.VOCABULARY || {}}
                        onAddToSrs={handleAddToSrs}
                        onReviewSrs={handleReviewSrs}
                    />
                )}
                {currentTab === 'grammar' && (
                    <GrammarModule 
                        dataList={grammarFiltered} 
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
                        userSrsMap={userSrsMap.GRAMMAR || {}}
                        onAddToSrs={handleAddToSrs}
                        onReviewSrs={handleReviewSrs}
                    />
                )}
                {currentTab === 'kanji' && (
                    <KanjiModule 
                        dataList={kanjiFiltered} 
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
                        userSrsMap={userSrsMap.KANJI || {}}
                        onAddToSrs={handleAddToSrs}
                        onReviewSrs={handleReviewSrs}
                    />
                )}
                {currentTab === 'reading' && (
                    <ReadingModule 
                        dataList={readingFiltered} 
                        vocabList={vocabFiltered}
                        kanjiList={kanjiFiltered}
                        grammarList={grammarFiltered}
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
                    />
                )}
                {currentTab === 'listening' && (
                    <ListeningModule 
                        dataList={listeningFiltered} 
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
                    />
                )}
                {currentTab === 'exams' && (
                    <ExamModule 
                        selectedLevel={selectedLevel}
                        vocabList={vocabFiltered}
                        kanjiList={kanjiFiltered}
                        grammarList={grammarFiltered}
                        readingList={readingFiltered}
                        listeningList={listeningFiltered}
                    />
                )}
                {currentTab === 'library' && (
                    <LibraryModule 
                        selectedLevel={selectedLevel}
                    />
                )}
            </div>

        </div>
    )
}

export default UserLearningApp