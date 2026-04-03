import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container">
          <p>© 2026 BookShelf — Nguyễn Thanh Hoài | 2251220051 | 22CT1</p>
        </div>
      </footer>
    </div>
  )
}

export default App
