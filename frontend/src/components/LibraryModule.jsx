import { useEffect, useState } from 'react'
import EpubReader from './EpubReader'

function getFileExt(url) {
    if (!url) return ''
    const clean = url.split('?')[0].split('#')[0]
    const parts = clean.split('.')
    return parts.length > 1 ? parts.pop().toLowerCase() : ''
}

function LibraryModule({ selectedLevel }) {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(false)
    const [activeBook, setActiveBook] = useState(null)
    const [showAllLevels, setShowAllLevels] = useState(false)

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true)
            try {
                const res = await fetch('http://localhost:8080/api/admin/books')
                if (res.ok) {
                    const data = await res.json()
                    setBooks(Array.isArray(data) ? data : [])
                }
            } catch (error) {
                console.error("Lỗi tải sách:", error)
            }
            setLoading(false)
        }
        fetchBooks()
    }, [])

    const filteredBooks = books.filter(book => {
        if (showAllLevels) return true
        return Number(book.jlptLevelID) === Number(selectedLevel)
    })

    if (activeBook) {
        return (
            <div style={{ padding: '10px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', background: 'var(--color-bg-card)', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                    <div>
                        <h2 style={{ color: '#fff', fontSize: '20px', margin: 0, fontWeight: '700' }}>{activeBook.title}</h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: '4px 0 0 0' }}>{activeBook.description}</p>
                    </div>
                    <button 
                        className="btn btn-secondary" 
                        onClick={() => setActiveBook(null)}
                        style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                        ← Quay lại Thư viện
                    </button>
                </div>

                <div style={{ background: 'var(--color-bg-card)', borderRadius: '16px', border: '1px solid var(--color-border)', padding: '8px', height: '80vh', overflow: 'hidden' }}>
                    {(() => {
                        const ext = getFileExt(activeBook.fileUrl)
                        if (ext === 'epub') {
                            return <EpubReader url={activeBook.fileUrl} />
                        }
                        if (ext === 'azw3') {
                            return (
                                <div className="empty-state" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '48px' }}>📕</span>
                                    <p>Định dạng AZW3 không thể đọc trực tiếp trên trình duyệt.<br />Hãy tải về và mở bằng ứng dụng đọc sách Kindle.</p>
                                    <a href={activeBook.fileUrl} className="btn btn-primary" download>⬇️ Tải file AZW3 về máy</a>
                                </div>
                            )
                        }
                        return (
                            <iframe
                                src={activeBook.fileUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 'none', borderRadius: '8px', background: '#fff' }}
                                title={activeBook.title}
                            />
                        )
                    })()}
                </div>
            </div>
        )
    }

    return (
        <div style={{ padding: '10px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                    <h2 style={{ color: '#fff', fontSize: '24px', fontWeight: '800', margin: 0 }}>📚 Thư Viện Tài Liệu</h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', margin: '4px 0 0 0' }}>
                        Xem sách giáo trình, tài liệu PDF ôn thi JLPT N{selectedLevel}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                        className={`tab-btn ${!showAllLevels ? 'active' : ''}`}
                        onClick={() => setShowAllLevels(false)}
                        style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '20px' }}
                    >
                        Cấp độ N{selectedLevel}
                    </button>
                    <button 
                        className={`tab-btn ${showAllLevels ? 'active' : ''}`}
                        onClick={() => setShowAllLevels(true)}
                        style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '20px' }}
                    >
                        Tất cả sách
                    </button>
                </div>
            </div>

            {loading ? (
                <p style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }} className="animate-pulse">
                    Đang nạp sách từ thư viện...
                </p>
            ) : filteredBooks.length === 0 ? (
                <div className="empty-state" style={{ padding: '60px 20px', background: 'var(--color-bg-card)', borderRadius: '16px', border: '1px solid var(--color-border)' }}>
                    <span style={{ fontSize: '48px', display: 'block', marginBottom: '16px' }}>📖</span>
                    <h3 style={{ color: '#fff', fontSize: '18px', margin: '0 0 8px 0' }}>Chưa có sách cho cấp độ N{selectedLevel}</h3>
                    <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '14px' }}>
                        Chọn "Tất cả sách" hoặc quay lại sau khi thủ thư cập nhật thêm.
                    </p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                    {filteredBooks.map(book => (
                        <div 
                            key={book.bookID} 
                            style={{ 
                                background: 'var(--color-bg-card)', 
                                border: '1px solid var(--color-border)', 
                                borderRadius: '16px', 
                                overflow: 'hidden', 
                                display: 'flex', 
                                flexDirection: 'column',
                                transition: 'all 0.3s ease',
                            }}
                            className="module-card"
                        >
                            <div style={{ height: '180px', overflow: 'hidden', position: 'relative', background: '#0b0f19' }}>
                                <img 
                                    src={book.coverUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80'} 
                                    alt={book.title} 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                                    onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80' }}
                                />
                                <span style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--color-primary)', color: '#fff', fontSize: '11px', padding: '4px 8px', borderRadius: '20px', fontWeight: 'bold' }}>
                                    JLPT N{book.jlptLevelID}
                                </span>
                            </div>
                            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '700', margin: 0, lineHeight: '1.4' }}>{book.title}</h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: 0, flex: 1, lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {book.description}
                                </p>
                                <button 
                                    className="btn btn-primary"
                                    onClick={() => setActiveBook(book)}
                                    style={{ width: '100%', marginTop: '12px', padding: '10px 0', fontSize: '13px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }}
                                >
                                    📖 Đọc sách
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default LibraryModule
