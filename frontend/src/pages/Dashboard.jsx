import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic } from 'antd'
import { UserOutlined, BookOutlined, FileTextOutlined, ArrowUpOutlined } from '@ant-design/icons'
import api from '../utils/api'

const Dashboard = () => {
  const [stats, setStats] = useState({
    userCount: 0,
    bookCount: 0,
    borrowCount: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    setLoading(true)
    try {
      const [usersRes, booksRes, borrowsRes] = await Promise.all([
        api.get('/users').catch(() => ({ code: 200, data: [] })),
        api.get('/books').catch(() => ({ code: 200, data: [] })),
        api.get('/borrows').catch(() => ({ code: 200, data: [] }))
      ])

      setStats({
        userCount: usersRes.code === 200 ? (usersRes.data?.length || 0) : 0,
        bookCount: booksRes.code === 200 ? (booksRes.data?.length || 0) : 0,
        borrowCount: borrowsRes.code === 200 ? (borrowsRes.data?.length || 0) : 0
      })
    } catch (error) {
      console.error('加载统计数据失败', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: '用户总数',
      value: stats.userCount,
      icon: <UserOutlined />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      bgGradient: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
      iconBg: 'rgba(102, 126, 234, 0.2)',
      className: 'user-card'
    },
    {
      title: '图书总数',
      value: stats.bookCount,
      icon: <BookOutlined />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      bgGradient: 'linear-gradient(135deg, rgba(240, 147, 251, 0.1) 0%, rgba(245, 87, 108, 0.1) 100%)',
      iconBg: 'rgba(240, 147, 251, 0.2)',
      className: 'book-card'
    },
    {
      title: '借阅记录',
      value: stats.borrowCount,
      icon: <FileTextOutlined />,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      bgGradient: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
      iconBg: 'rgba(79, 172, 254, 0.2)',
      className: 'borrow-card'
    },
  ]

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: 700,
          margin: 0,
          marginBottom: 8,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          系统概览
        </h1>
        <p style={{ 
          color: 'var(--text-secondary)', 
          fontSize: '16px',
          margin: 0
        }}>
          欢迎使用图书借阅管理系统
        </p>
      </div>
      
      <Row gutter={[24, 24]}>
        {statCards.map((card, index) => (
          <Col xs={24} sm={24} md={8} key={index}>
            <Card
              className={`stat-card ${card.className} card-hover`}
              style={{
                background: card.bgGradient,
                border: `1px solid ${card.iconBg}`,
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative'
              }}
              bodyStyle={{ padding: '32px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                    marginBottom: '16px',
                    fontWeight: 500
                  }}>
                    {card.title}
                  </div>
                  <div style={{
                    fontSize: '36px',
                    fontWeight: 700,
                    background: card.gradient,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    lineHeight: 1.2,
                    marginBottom: '8px'
                  }}>
                    {loading ? '...' : stats[card.title === '用户总数' ? 'userCount' : card.title === '图书总数' ? 'bookCount' : 'borrowCount']}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4
                  }}>
                    <ArrowUpOutlined style={{ color: '#52c41a' }} />
                    <span>实时数据</span>
                  </div>
                </div>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: card.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  color: 'var(--primary-color)',
                  flexShrink: 0
                }}>
                  {card.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <div style={{
        marginTop: 40,
        padding: '32px',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
        borderRadius: '20px',
        border: '1px solid rgba(102, 126, 234, 0.1)'
      }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: 600,
          marginBottom: 16,
          color: 'var(--text-primary)'
        }}>
          📊 系统功能
        </h3>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <div style={{
              padding: '20px',
              background: 'white',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '32px', marginBottom: 8 }}>👥</div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>用户管理</div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div style={{
              padding: '20px',
              background: 'white',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '32px', marginBottom: 8 }}>📚</div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>图书管理</div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div style={{
              padding: '20px',
              background: 'white',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '32px', marginBottom: 8 }}>📖</div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>借阅管理</div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div style={{
              padding: '20px',
              background: 'white',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '32px', marginBottom: 8 }}>⚙️</div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>系统设置</div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default Dashboard

