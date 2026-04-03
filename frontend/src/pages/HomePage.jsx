import { useState, useEffect, useCallback } from 'react'
import BookCard from '../components/BookCard'
import BookForm from '../components/BookForm'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const GENRES = ['All', 'Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Fantasy', 'Romance', 'Mystery', 'Biography', 'Self-Help', 'Other']

function HomePage() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (genre !== 'All') params.append('genre', genre)

      const res = await fetch(`${API_URL}/api/books?${params}`)
      const data = await res.json()
      setBooks(data)
    } catch (error) {
      console.error('Error fetching books:', error)
      showToast('Không thể kết nối đến server', 'error')
    } finally {
      setLoading(false)
    }
  }, [search, genre])

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchBooks()
    }, 300)
    return () => clearTimeout(timer)
  }, [fetchBooks])

  const handleCreate = async (bookData) => {
    try {
      const res = await fetch(`${API_URL}/api/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      })
      if (res.ok) {
        showToast('Thêm sách thành công! 📖')
        setShowForm(false)
        fetchBooks()
      } else {
        const error = await res.json()
        showToast(error.message || 'Thêm sách thất bại', 'error')
      }
    } catch (error) {
      showToast('Lỗi kết nối server', 'error')
    }
  }

  const handleUpdate = async (bookData) => {
    try {
      const res = await fetch(`${API_URL}/api/books/${editingBook._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      })
      if (res.ok) {
        showToast('Cập nhật sách thành công! ✅')
        setEditingBook(null)
        fetchBooks()
      } else {
        const error = await res.json()
        showToast(error.message || 'Cập nhật thất bại', 'error')
      }
    } catch (error) {
      showToast('Lỗi kết nối server', 'error')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa cuốn sách này?')) return

    try {
      const res = await fetch(`${API_URL}/api/books/${id}`, {
        method: 'DELETE'
      })
      if (res.ok) {
        showToast('Đã xóa sách! 🗑️')
        fetchBooks()
      }
    } catch (error) {
      showToast('Lỗi kết nối server', 'error')
    }
  }

  const handleEdit = (book) => {
    setEditingBook(book)
  }

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero">
        <h1>
          📚 Quản lý <span className="gradient-text">Bộ sưu tập Sách</span>
        </h1>
        <p>Thêm, quản lý và khám phá bộ sưu tập sách cá nhân của bạn</p>
      </section>

      {/* Controls */}
      <div className="controls-bar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Tìm kiếm theo tên sách hoặc tác giả..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          {GENRES.map(g => (
            <option key={g} value={g}>
              {g === 'All' ? '📂 Tất cả thể loại' : g}
            </option>
          ))}
        </select>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          ➕ Thêm sách
        </button>
      </div>

      {/* Book List */}
      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Đang tải sách...</p>
        </div>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>Chưa có sách nào</h3>
          <p>Hãy thêm cuốn sách đầu tiên vào bộ sưu tập của bạn!</p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            ➕ Thêm sách ngay
          </button>
        </div>
      ) : (
        <div className="book-grid stagger-children">
          {books.map(book => (
            <BookCard
              key={book._id}
              book={book}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Add Form Modal */}
      {showForm && (
        <BookForm
          onSubmit={handleCreate}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* Edit Form Modal */}
      {editingBook && (
        <BookForm
          book={editingBook}
          onSubmit={handleUpdate}
          onClose={() => setEditingBook(null)}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default HomePage
