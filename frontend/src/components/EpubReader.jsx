import { useEffect, useRef, useState } from 'react'
import ePub from 'epubjs'

function EpubReader({ url }) {
    const viewerRef = useRef(null)
    const renditionRef = useRef(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        setError(null)
        const book = ePub(url)
        const rendition = book.renderTo(viewerRef.current, {
            width: '100%',
            height: '100%',
            spread: 'always',
        })
        renditionRef.current = rendition

        rendition.display().catch(() => setError('Không thể mở file EPUB này. File có thể bị lỗi hoặc không đúng định dạng.'))

        const handleKey = (e) => {
            if (e.key === 'ArrowLeft') rendition.prev()
            if (e.key === 'ArrowRight') rendition.next()
        }
        document.addEventListener('keyup', handleKey)

        return () => {
            document.removeEventListener('keyup', handleKey)
            book.destroy()
        }
    }, [url])

    if (error) {
        return (
            <div className="empty-state" style={{ padding: '60px 20px' }}>
                <p>{error}</p>
                <a href={url} className="btn btn-primary" download style={{ marginTop: '12px', display: 'inline-flex' }}>
                    ⬇️ Tải file EPUB về máy
                </a>
            </div>
        )
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div ref={viewerRef} style={{ flex: 1, background: '#fff', borderRadius: '8px', overflow: 'hidden' }} />
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', padding: '12px 0 0' }}>
                <button className="btn btn-secondary" onClick={() => renditionRef.current?.prev()}>← Trang trước</button>
                <button className="btn btn-secondary" onClick={() => renditionRef.current?.next()}>Trang sau →</button>
            </div>
        </div>
    )
}

export default EpubReader
