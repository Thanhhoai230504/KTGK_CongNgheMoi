import { useState, useEffect } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function AboutPage() {
  const [healthStatus, setHealthStatus] = useState(null)
  const [healthLoading, setHealthLoading] = useState(true)

  useEffect(() => {
    checkHealth()
  }, [])

  const checkHealth = async () => {
    try {
      setHealthLoading(true)
      const res = await fetch(`${API_URL}/health`)
      const data = await res.json()
      setHealthStatus(data.status === 'ok' ? 'ok' : 'error')
    } catch {
      setHealthStatus('error')
    } finally {
      setHealthLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="about-page">
        <div className="about-header">
          <h1>
            ℹ️ Giới thiệu <span className="gradient-text">BookShelf</span>
          </h1>
          <p>Thông tin sinh viên và chi tiết ứng dụng</p>
        </div>

        <div className="about-grid">
          {/* Student Info Card */}
          <div className="about-card">
            <div className="about-card-icon">🎓</div>
            <h3>Thông tin Sinh viên</h3>
            <div className="about-card-info">
              <div className="info-row">
                <span className="info-label">Họ và tên</span>
                <span className="info-value">Nguyễn Thanh Hoài</span>
              </div>
              <div className="info-row">
                <span className="info-label">Mã số sinh viên</span>
                <span className="info-value">2251220051</span>
              </div>
              <div className="info-row">
                <span className="info-label">Lớp</span>
                <span className="info-value">22CT1</span>
              </div>
              <div className="info-row">
                <span className="info-label">Môn học</span>
                <span className="info-value">Công Nghệ Mới</span>
              </div>
            </div>
          </div>

          {/* Application Info Card */}
          <div className="about-card">
            <div className="about-card-icon">📚</div>
            <h3>Thông tin Ứng dụng</h3>
            <div className="about-card-info">
              <div className="info-row">
                <span className="info-label">Tên ứng dụng</span>
                <span className="info-value">BookShelf</span>
              </div>
              <div className="info-row">
                <span className="info-label">Phiên bản</span>
                <span className="info-value">1.0.0</span>
              </div>
              <div className="info-row">
                <span className="info-label">Mô tả</span>
                <span className="info-value">Quản lý Sách cá nhân</span>
              </div>
              <div className="info-row">
                <span className="info-label">Loại dự án</span>
                <span className="info-value">DevOps Mini Project</span>
              </div>
            </div>
          </div>

          {/* Technology Stack Card */}
          <div className="about-card">
            <div className="about-card-icon">⚙️</div>
            <h3>Công nghệ sử dụng</h3>
            <div className="about-card-info">
              <div className="info-row">
                <span className="info-label">Frontend</span>
                <span className="info-value">React + Vite</span>
              </div>
              <div className="info-row">
                <span className="info-label">Backend</span>
                <span className="info-value">Node.js + Express</span>
              </div>
              <div className="info-row">
                <span className="info-label">Database</span>
                <span className="info-value">MongoDB</span>
              </div>
              <div className="info-row">
                <span className="info-label">Containerization</span>
                <span className="info-value">Docker + Compose</span>
              </div>
            </div>
            <div className="tech-tags">
              <span className="tech-tag">React 18</span>
              <span className="tech-tag">Express.js</span>
              <span className="tech-tag">MongoDB</span>
              <span className="tech-tag">Docker</span>
              <span className="tech-tag">Nginx</span>
              <span className="tech-tag">Mongoose</span>
            </div>
          </div>

          {/* Health Check Card */}
          <div className="about-card">
            <div className="about-card-icon">🏥</div>
            <h3>Health Check</h3>
            <div className="about-card-info">
              <div className="info-row">
                <span className="info-label">API Endpoint</span>
                <span className="info-value">/health</span>
              </div>
              <div className="info-row">
                <span className="info-label">Trạng thái</span>
                <span className="info-value">
                  {healthLoading ? (
                    'Đang kiểm tra...'
                  ) : (
                    <span className="health-status">
                      <span className={`health-dot ${healthStatus === 'ok' ? '' : 'error'}`}></span>
                      {healthStatus === 'ok' ? 'Hoạt động bình thường' : 'Không kết nối được'}
                    </span>
                  )}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Response</span>
                <span className="info-value" style={{ fontFamily: 'monospace' }}>
                  {`{ "status": "${healthStatus || '...'}" }`}
                </span>
              </div>
            </div>
            <div style={{ marginTop: '16px' }}>
              <button className="btn btn-ghost btn-sm" onClick={checkHealth}>
                🔄 Kiểm tra lại
              </button>
            </div>
          </div>

          {/* Features Card */}
          <div className="about-card">
            <div className="about-card-icon">✨</div>
            <h3>Tính năng chính</h3>
            <div className="about-card-info">
              <div className="info-row">
                <span className="info-label">📖</span>
                <span className="info-value">Xem danh sách sách</span>
              </div>
              <div className="info-row">
                <span className="info-label">➕</span>
                <span className="info-value">Thêm sách mới</span>
              </div>
              <div className="info-row">
                <span className="info-label">✏️</span>
                <span className="info-value">Chỉnh sửa thông tin sách</span>
              </div>
              <div className="info-row">
                <span className="info-label">🗑️</span>
                <span className="info-value">Xóa sách</span>
              </div>
              <div className="info-row">
                <span className="info-label">🔍</span>
                <span className="info-value">Tìm kiếm & lọc theo thể loại</span>
              </div>
              <div className="info-row">
                <span className="info-label">⭐</span>
                <span className="info-value">Đánh giá sách (1-5 sao)</span>
              </div>
            </div>
          </div>

          {/* Use Cases Card */}
          <div className="about-card">
            <div className="about-card-icon">🎯</div>
            <h3>Use Cases</h3>
            <div className="about-card-info">
              <div className="info-row">
                <span className="info-label">UC01</span>
                <span className="info-value">Người dùng xem bộ sưu tập sách</span>
              </div>
              <div className="info-row">
                <span className="info-label">UC02</span>
                <span className="info-value">Người dùng thêm sách mới</span>
              </div>
              <div className="info-row">
                <span className="info-label">UC03</span>
                <span className="info-value">Người dùng chỉnh sửa sách</span>
              </div>
              <div className="info-row">
                <span className="info-label">UC04</span>
                <span className="info-value">Người dùng xóa sách</span>
              </div>
              <div className="info-row">
                <span className="info-label">UC05</span>
                <span className="info-value">Người dùng tìm kiếm sách</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
