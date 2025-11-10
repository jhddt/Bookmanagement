import React, { useState, useEffect } from 'react'
import { Form, Input, Button, Card, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import api from '../utils/api'
import { authService } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()
  const navigate = useNavigate()

  // 如果已经登录，重定向到dashboard
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  const handleSubmit = async (values) => {
    setLoading(true)
    try {
      const { username, password } = values
      
      // 先尝试查询管理员
      let adminResult = null
      try {
        adminResult = await api.get(`/admins/username/${encodeURIComponent(username)}`)
        console.log('管理员查询结果:', adminResult)
      } catch (e) {
        console.log('管理员查询异常:', e.response?.status, e.message)
        // 网络错误或HTTP错误，继续查询用户
      }

      // 如果找到管理员且密码匹配
      if (adminResult && adminResult.code === 200 && adminResult.data) {
        const admin = adminResult.data
        if (admin.password === password) {
          if (admin.status === 1) {
            // 管理员登录成功
            authService.login({
              id: admin.id,
              username: admin.username,
              name: admin.name,
              role: 'admin'
            })
            message.success('管理员登录成功')
            navigate('/dashboard')
            return
          } else {
            message.error('管理员账户已被禁用')
            setLoading(false)
            return
          }
        } else {
          // 密码错误
          message.error('用户名或密码错误')
          setLoading(false)
          return
        }
      }

      // 查询普通用户
      let userResult = null
      try {
        userResult = await api.get(`/users/username/${encodeURIComponent(username)}`)
        console.log('用户查询结果:', userResult)
      } catch (e) {
        console.error('用户查询异常:', e.response?.status, e.message)
        // 网络错误或HTTP错误
      }

      // 如果找到用户且密码匹配
      if (userResult && userResult.code === 200 && userResult.data) {
        const user = userResult.data
        if (user.password === password) {
          if (user.status === 1) {
            // 普通用户登录成功
            authService.login({
              id: user.id,
              username: user.username,
              name: user.name,
              role: 'user'
            })
            message.success('登录成功')
            navigate('/dashboard')
            return
          } else {
            message.error('账户已被禁用')
            setLoading(false)
            return
          }
        } else {
          // 密码错误
          message.error('用户名或密码错误')
          setLoading(false)
          return
        }
      }

      // 如果既不是管理员也不是用户，或者密码错误
      message.error('用户名或密码错误')
    } catch (error) {
      console.error('登录错误:', error)
      if (error.response) {
        console.error('响应状态:', error.response.status)
        console.error('响应数据:', error.response.data)
        message.error(`登录失败: ${error.response.status} ${error.response.statusText}`)
      } else if (error.request) {
        console.error('请求未收到响应:', error.request)
        message.error('登录失败: 无法连接到服务器，请检查后端服务是否运行')
      } else {
        message.error('登录失败: ' + error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* 背景装饰元素 */}
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        top: '-250px',
        right: '-250px',
        animation: 'pulse 4s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        bottom: '-150px',
        left: '-150px',
        animation: 'pulse 3s ease-in-out infinite'
      }} />
      
      <Card
        className="animate-fade-in"
        style={{ 
          width: 450,
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: 'none',
          backdropFilter: 'blur(10px)',
          background: 'rgba(255, 255, 255, 0.95)'
        }}
        bodyStyle={{ padding: '40px' }}
      >
        <div style={{ 
          textAlign: 'center', 
          marginBottom: 32 
        }}>
          <div style={{
            fontSize: 48,
            marginBottom: 16,
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            📚
          </div>
          <h1 style={{ 
            fontSize: 32, 
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: 0,
            marginBottom: 8
          }}>
            图书借阅系统
          </h1>
          <p style={{ 
            color: '#64748b', 
            fontSize: 14,
            margin: 0
          }}>
            Book Management System
          </p>
        </div>
        
        <Form
          form={form}
          name="login"
          onFinish={handleSubmit}
          autoComplete="off"
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="username"
            label={<span style={{ fontWeight: 500 }}>用户名</span>}
            rules={[{ required: true, message: '请输入用户名' }]}
            style={{ marginBottom: 20 }}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#6366f1' }} />}
              placeholder="请输入用户名"
              style={{ 
                borderRadius: '12px',
                padding: '10px 16px',
                fontSize: '15px'
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span style={{ fontWeight: 500 }}>密码</span>}
            rules={[{ required: true, message: '请输入密码' }]}
            style={{ marginBottom: 24 }}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#6366f1' }} />}
              placeholder="请输入密码"
              style={{ 
                borderRadius: '12px',
                padding: '10px 16px',
                fontSize: '15px'
              }}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
              style={{
                height: 48,
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease'
              }}
            >
              登录
            </Button>
          </Form.Item>
        </Form>
        
        <div style={{ 
          textAlign: 'center', 
          marginTop: 32,
          padding: '20px',
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
          borderRadius: '12px',
          border: '1px solid rgba(102, 126, 234, 0.2)'
        }}>
          <p style={{ 
            margin: 0, 
            color: '#64748b', 
            fontSize: '13px',
            lineHeight: '1.8'
          }}>
            <strong style={{ color: '#6366f1' }}>测试账号：</strong><br />
            管理员：<code style={{ background: 'rgba(102, 126, 234, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>admin</code> / <code style={{ background: 'rgba(102, 126, 234, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>123456</code><br />
            普通用户：<code style={{ background: 'rgba(102, 126, 234, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>zhangsan</code> / <code style={{ background: 'rgba(102, 126, 234, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>123456</code>
          </p>
        </div>
      </Card>
    </div>
  )
}

export default Login

