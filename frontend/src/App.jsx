import './styles.css'

const lessons = [
    { title: 'Từ vựng cơ bản', level: 'N5', desc: 'Học 50 từ vựng thường gặp.' },
    { title: 'Ngữ pháp mẫu', level: 'N4', desc: 'Ôn cấu trúc câu thông dụng.' },
    { title: 'Kanji hàng ngày', level: 'N3', desc: 'Luyện đọc và viết Kanji.' },
]

function App() {
    return (
        <div className="user-app">
            <header className="hero-section">
                <div>
                    <p className="eyebrow">NihongoBoost</p>
                    <h1>Học tiếng Nhật mỗi ngày</h1>
                    <p>Giao diện người dùng cho hệ thống học tập, từ vựng, ngữ pháp và luyện thi JLPT.</p>
                </div>
            </header>

            <section className="lesson-grid">
                {lessons.map((lesson) => (
                    <article key={lesson.title} className="lesson-card">
                        <h3>{lesson.title}</h3>
                        <p className="lesson-level">{lesson.level}</p>
                        <p>{lesson.desc}</p>
                        <button type="button">Bắt đầu</button>
                    </article>
                ))}
            </section>
        </div>
    )
}

export default App
