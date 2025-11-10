import React, { useState } from 'react'
import { Layout, Menu, Button, Avatar } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  BookOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BookOutlined as BookIcon
} from '@ant-design/icons'
import { authService } from '../utils/auth'

const { Header, Sider, Content } = Layout

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const currentUser = authService.getCurrentUser()

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined style={{ fontSize: '18px' }} />,
      label: '首页',
    },
    {
      key: '/users',
      icon: <UserOutlined style={{ fontSize: '18px' }} />,
      label: '用户管理',
    },
    {
      key: '/admins',
      icon: <TeamOutlined style={{ fontSize: '18px' }} />,
      label: '管理员管理',
    },
    {
      key: '/books',
      icon: <BookOutlined style={{ fontSize: '18px' }} />,
      label: '图书管理',
    },
    {
      key: '/borrows',
      icon: <FileTextOutlined style={{ fontSize: '18px' }} />,
      label: '借阅管理',
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <Sider 
        collapsible 
        collapsed={collapsed} 
        onCollapse={setCollapsed}
        width={260}
        style={{
          background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
          boxShadow: '4px 0 20px rgba(0, 0, 0, 0.1)',
          position: 'relative',
          zIndex: 100
        }}
        trigger={null}
      >
        <div style={{ 
          height: 64, 
          margin: 16,
          marginBottom: 24,
          background: 'rgba(99, 102, 241, 0.2)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: collapsed ? '16px' : '18px',
          transition: 'all 0.3s ease',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.2)'
        }}>
          {collapsed ? (
            <BookIcon style={{ fontSize: '24px' }} />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookIcon style={{ fontSize: '24px' }} />
              <span>图书借阅系统</span>
            </div>
          )}
        </div>
        <Menu
          theme="dark"
          selectedKeys={[location.pathname]}
          mode="inline"
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '0 12px'
          }}
        />
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: 0,
          right: 0,
          padding: '0 16px'
        }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              width: '100%',
              color: 'rgba(255, 255, 255, 0.85)',
              height: 40,
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
          >
            {!collapsed && <span style={{ marginLeft: 8 }}>收起菜单</span>}
          </Button>
        </div>
      </Sider>
      <Layout>
        <Header style={{ 
          padding: '0 24px', 
          background: '#ffffff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: 64,
          position: 'sticky',
          top: 0,
          zIndex: 99,
          overflow: 'hidden'
        }}>
          <h1 style={{ 
            margin: 0, 
            fontSize: '20px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            flexShrink: 0,
            maxWidth: '300px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            {menuItems.find(item => item.key === location.pathname)?.label || '图书借阅系统'}
          </h1>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 8,
            flexShrink: 0,
            minWidth: 0,
            marginLeft: '16px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 10px 4px 4px',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
              borderRadius: '20px',
              border: '1px solid rgba(102, 126, 234, 0.2)',
              flexShrink: 0,
              maxWidth: '180px'
            }}>
              <Avatar 
                size={26}
                style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: 'bold',
                  flexShrink: 0
                }}
              >
                {(currentUser?.name || currentUser?.username || 'U').charAt(0).toUpperCase()}
              </Avatar>
              <div style={{ 
                minWidth: 0,
                maxWidth: '120px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  fontSize: '12px', 
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  lineHeight: '1.2'
                }}>
                  {currentUser?.name || currentUser?.username}
                </div>
                <div style={{ 
                  fontSize: '10px', 
                  color: 'var(--text-secondary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  lineHeight: '1.2'
                }}>
                  {currentUser?.role === 'admin' ? '管理员' : '普通用户'}
                </div>
              </div>
            </div>
            <Button 
              type="text" 
              icon={<LogoutOutlined />} 
              onClick={handleLogout}
              style={{
                borderRadius: '8px',
                padding: '4px 8px',
                height: '32px',
                minWidth: '32px',
                transition: 'all 0.3s ease',
                flexShrink: 0
              }}
              title="退出登录"
            >
              <span style={{ 
                fontSize: '12px',
                marginLeft: '4px'
              }}>
                退出
              </span>
            </Button>
          </div>
        </Header>
        <Content style={{ 
          margin: '24px',
          padding: 0,
          minHeight: 280,
          background: 'transparent'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            minHeight: 'calc(100vh - 112px)'
          }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout

