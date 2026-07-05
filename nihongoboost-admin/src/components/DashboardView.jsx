import { useEffect, useState } from 'react'

function DashboardView() {
    const [stats, setStats] = useState([])

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [usersResponse, vocabResponse, grammarResponse, kanjiResponse, levelResponse] = await Promise.all([
                    fetch('http://localhost:8080/api/admin/users/count'),
                    fetch('http://localhost:8080/api/admin/vocabularies'),
                    fetch('http://localhost:8080/api/admin/grammars'),
                    fetch('http://localhost:8080/api/admin/kanjis'),
                    fetch('http://localhost:8080/api/admin/levels'),
                ])

                const userCount = await usersResponse.json()
                const vocabCount = await vocabResponse.json()
                const grammarCount = await grammarResponse.json()
                const kanjiCount = await kanjiResponse.json()
                const levelCount = await levelResponse.json()

                setStats([
                    { title: 'Tổng người dùng', value: userCount, description: 'Tài khoản đang có trên hệ thống' },
                    { title: 'Từ vựng', value: vocabCount.length, description: 'Số mục từ vựng trong DB' },
                    { title: 'Ngữ pháp', value: grammarCount.length, description: 'Số mẫu ngữ pháp trong DB' },
                    { title: 'Kanji', value: kanjiCount.length, description: 'Số ký tự Kanji trong DB' },
                    { title: 'JLPT', value: levelCount.length, description: 'Số cấp độ JLPT trong DB' },
                ])
            } catch (error) {
                setStats([
                    { title: 'Tổng người dùng', value: '—', description: 'Không thể kết nối backend' },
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
