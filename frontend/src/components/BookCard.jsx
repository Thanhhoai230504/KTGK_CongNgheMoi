function BookCard({ book, onEdit, onDelete }) {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : 'empty'}`}>
        ★
      </span>
    ))
  }

  return (
    <div className="book-card">
      <div className="book-card-header">
        <h3 className="book-card-title">{book.title}</h3>
        <span className="book-card-genre">{book.genre}</span>
      </div>
      <p className="book-card-author">
        ✍️ {book.author}
      </p>
      <p className="book-card-year">📅 Năm xuất bản: {book.year}</p>
      <div className="book-card-rating">
        {renderStars(book.rating)}
      </div>
      {book.description && (
        <p className="book-card-description">{book.description}</p>
      )}
      <div className="book-card-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(book)}>
          ✏️ Sửa
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(book._id)}>
          🗑️ Xóa
        </button>
      </div>
    </div>
  )
}

export default BookCard
