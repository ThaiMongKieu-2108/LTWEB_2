import { useEffect, useState } from 'react'
import Dashboard from './Dashboard'
import ReadingModule from './ReadingModule'
import ListeningModule from './ListeningModule'
import VocabModule from './VocabModule'
import GrammarModule from './GrammarModule'
import KanjiModule from './KanjiModule'
import ExamModule from './ExamModule'

// Backend endpoints setup
const API_READING = 'http://localhost:8080/api/admin/reading'
const API_LISTENING = 'http://localhost:8080/api/admin/listening'
const API_VOCAB = 'http://localhost:8080/api/admin/vocabularies'
const API_GRAMMAR = 'http://localhost:8080/api/admin/grammars'
const API_KANJI = 'http://localhost:8080/api/admin/kanjis'

function UserLearningApp() {
    const [currentTab, setCurrentTab] = useState('dashboard')
    const [selectedLevel, setSelectedLevel] = useState(3) // Default to N3
    
    // Databases
    const [vocabList, setVocabList] = useState([])
    const [grammarList, setGrammarList] = useState([])
    const [kanjiList, setKanjiList] = useState([])
    const [readingList, setReadingList] = useState([])
    const [listeningList, setListeningList] = useState([])
    
    const [loading, setLoading] = useState(false)
    const [searchKeyword, setSearchKeyword] = useState('')

    // Fetch all learning data
    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true)
            try {
                // Fetch all endpoints concurrently
                const [resReading, resListening, resVocab, resGrammar, resKanji] = await Promise.all([
                    fetch(API_READING),
                    fetch(API_LISTENING),
                    fetch(API_VOCAB),
                    fetch(API_GRAMMAR),
                    fetch(API_KANJI)
                ])

                const dReading = resReading.ok ? await resReading.json() : []
                const dListening = resListening.ok ? await resListening.json() : []
                const dVocab = resVocab.ok ? await resVocab.json() : []
                const dGrammar = resGrammar.ok ? await resGrammar.json() : []
                const dKanji = resKanji.ok ? await resKanji.json() : []

                setReadingList(Array.isArray(dReading) ? dReading : [])
                setListeningList(Array.isArray(dListening) ? dListening : [])
                setVocabList(Array.isArray(dVocab) ? dVocab : [])
                setGrammarList(Array.isArray(dGrammar) ? dGrammar : [])
                setKanjiList(Array.isArray(dKanji) ? dKanji : [])
            } catch (error) {
                console.error("Lỗi nạp dữ liệu từ backend:", error)
            }
            setLoading(false)
        }
        fetchAllData()
    }, [])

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
                {currentTab === 'vocab' && (
                    <VocabModule 
                        dataList={vocabFiltered} 
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
                    />
                )}
                {currentTab === 'grammar' && (
                    <GrammarModule 
                        dataList={grammarFiltered} 
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
                    />
                )}
                {currentTab === 'kanji' && (
                    <KanjiModule 
                        dataList={kanjiFiltered} 
                        loading={loading}
                        searchKeyword={searchKeyword}
                        setSearchKeyword={setSearchKeyword}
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
            </div>

        </div>
    )
}

export default UserLearningApp