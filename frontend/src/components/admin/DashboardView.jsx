import { useEffect, useState } from 'react'

function DashboardView() {
    const [stats, setStats] = useState([])

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [
                    usersResponse,
                    vocabResponse,
                    grammarResponse,
                    kanjiResponse,
                    levelResponse,
                    readingResponse,   // Thêm gọi API Đọc hiểu
                    listeningResponse, // Thêm gọi API Nghe hiểu
                    examsResponse      // Thêm gọi API Đề thi thử
                ] = await Promise.all([
                    fetch('http://localhost:8080/api/admin/users/count'),
                    fetch('http://localhost:8080/api/admin/vocabularies'),
                    fetch('http://localhost:8080/api/admin/grammars'),
                    fetch('http://localhost:8080/api/admin/kanjis'),
                    fetch('http://localhost:8080/api/admin/levels'),
                    fetch('http://localhost:8080/api/admin/reading'),   // API Đọc hiểu
                    fetch('http://localhost:8080/api/admin/listening'), // API Nghe hiểu
                    fetch('http://localhost:8080/api/admin/exams'),     // API Đề thi thử
                ])

                const userCount = usersResponse.ok ? await usersResponse.json() : null
                const vocabCount = await vocabResponse.json()
                const grammarCount = await grammarResponse.json()
                const kanjiCount = await kanjiResponse.json()
                const levelCount = await levelResponse.json()
                const readingCount = await readingResponse.json()
                const listeningCount = await listeningResponse.json()
                const examsCount = await examsResponse.json()

                setStats([
                    { title: 'Tổng người dùng', value: userCount ?? '—', description: userCount === null ? 'Chỉ Admin mới xem được' : 'Tài khoản đang có trên hệ thống' },
                    { title: 'Từ vựng', value: vocabCount.length, description: 'Số mục từ vựng trong DB' },
                    { title: 'Ngữ pháp', value: grammarCount.length, description: 'Số mẫu ngữ pháp trong DB' },
                    { title: 'Kanji', value: kanjiCount.length, description: 'Số ký tự Kanji trong DB' },
                    { title: 'JLPT', value: levelCount.length, description: 'Số cấp độ JLPT trong DB' },
                    // Cập nhật các trường dữ liệu học liệu mới vào Dashboard
                    { title: 'Bài Đọc hiểu', value: readingCount.length, description: 'Số bài luyện đọc hiểu' },
                    { title: 'Bài Nghe hiểu', value: listeningCount.length, description: 'Số file bài học nghe' },
                    { title: 'Đề thi thử', value: examsCount.length, description: 'Số bộ đề mock-exam' },
                ])
            } catch (error) {
                setStats([
                    { title: 'Tổng người dùng', value: '—', description: 'Không thể kết nối backend hoặc thiếu API endpoint' },
                ])
            }
        }

        loadStats()
    }, [])

    return (
        <div className="stats-grid">
            {stats.map((item) => (
                <div key={item.title} className="stat-card">
                    <p className="stat-label">{item.title}</p>
                    <h3>{item.value}</h3>
                    <span>{item.description}</span>
                </div>
            ))}
        </div>
    )
}

export default DashboardView