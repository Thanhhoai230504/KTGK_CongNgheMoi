import { useState, useEffect } from 'react'

const GENRES = [
  'Fiction', 'Non-Fiction', 'Science', 'Technology',
  'History', 'Fantasy', 'Romance', 'Mystery',
  'Biography', 'Self-Help', 'Other'
]

const initialForm = {
  title: '',
  author: '',
  genre: 'Fiction',
  year: new Date().getFullYear(),
  description: '',
  rating: 3
}

function BookForm({ book, onSubmit, onClose }) {
  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || 'Fiction',
        year: book.year || new Date().getFullYear(),
        description: book.description || '',
        rating: book.rating || 3
      })
    }
  }, [book])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleRating = (value) => {
    setForm(prev => ({ ...prev, rating: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...form,
      year: parseInt(form.year),
      rating: parseInt(form.rating)
    })
  }

  const renderStarInput = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        className="star-btn"
        onClick={() => handleRating(i + 1)}
      >
        <span style={{ color: i < form.rating ? '#fbbf24' : '#64748b', opacity: i < form.rating ? 1 : 0.3 }}>
          ★
        </span>
      </button>
    ))
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">
          {book ? '✏️' : '📖'}{' '}
          <span className="gradient-text">
            {book ? 'Cập nhật sách' : 'Thêm sách mới'}
          </span>
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Tên sách</label>
            <input
              id="title"
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Nhập tên sách..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Tác giả</label>
            <input
              id="author"
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Nhập tên tác giả..."
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="genre">Thể loại</label>
              <select id="genre" name="genre" value={form.genre} onChange={handleChange}>
                {GENRES.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="year">Năm xuất bản</label>
              <input
                id="year"
                type="number"
                name="year"
                value={form.year}
                onChange={handleChange}
                min="1000"
                max={new Date().getFullYear()}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Đánh giá</label>
            <div className="rating-input">
              {renderStarInput()}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Mô tả</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Viết mô tả ngắn về cuốn sách..."
              rows="3"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary">
              {book ? '💾 Cập nhật' : '➕ Thêm sách'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookForm
