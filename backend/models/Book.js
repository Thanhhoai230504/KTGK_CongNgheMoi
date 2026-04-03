const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    trim: true
  },
  genre: {
    type: String,
    required: [true, 'Genre is required'],
    trim: true,
    enum: [
      'Fiction',
      'Non-Fiction',
      'Science',
      'Technology',
      'History',
      'Fantasy',
      'Romance',
      'Mystery',
      'Biography',
      'Self-Help',
      'Other'
    ]
  },
  year: {
    type: Number,
    required: [true, 'Publication year is required'],
    min: 1000,
    max: new Date().getFullYear()
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);
