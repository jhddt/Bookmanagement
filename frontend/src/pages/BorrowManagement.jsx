import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, InputNumber, message, Space, Popconfirm, Tag } from 'antd'
import { PlusOutlined, CheckOutlined } from '@ant-design/icons'
import api from '../utils/api'
import { authService } from '../utils/auth'

const BorrowManagement = () => {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(false)
  const [borrowModalVisible, setBorrowModalVisible] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    loadRecords()
  }, [])

  const loadRecords = async () => {
    setLoading(true)
    try {
      const result = await api.get('/borrows')
      if (result.code === 200) {
        let allRecords = result.data || []
        
        // 如果不是管理员，只显示当前用户的借阅记录
        const currentUser = authService.getCurrentUser()
        if (currentUser && !authService.isAdmin()) {
          allRecords = allRecords.filter(record => record.userId === currentUser.id)
        }
        
        setRecords(allRecords)
      }
    } catch (error) {
      message.error('加载借阅记录失败')
    } finally {
      setLoading(false)
    }
  }

  const handleBorrow = () => {
    form.resetFields()
    setBorrowModalVisible(true)
  }

  const handleBorrowSubmit = async () => {
    try {
      const values = await form.validateFields()
      const currentUser = authService.getCurrentUser()
      
      // 如果不是管理员，使用当前登录用户的ID
      const userId = authService.isAdmin() ? values.userId : currentUser.id
      
      const result = await api.post(`/borrows/borrow?userId=${userId}&bookId=${values.bookId}&days=${values.days || 30}`)
      if (result.code === 200) {
        message.success('借阅成功')
        setBorrowModalVisible(false)
        loadRecords()
      } else {
        message.error(result.message || '借阅失败')
      }
    } catch (error) {
      message.error('借阅失败')
    }
  }

  const handleReturn = async (id) => {
    try {
      const result = await api.post(`/borrows/return/${id}`)
      if (result.code === 200) {
        message.success('归还成功')
        loadRecords()
      } else {
        message.error(result.message || '归还失败')
      }
    } catch (error) {
      message.error('归还失败')
    }
  }

  const getStatusTag = (status) => {
    const statusMap = {
      0: { text: '已归还', color: 'success' },
      1: { text: '借阅中', color: 'processing' },
      2: { text: '逾期', color: 'error' },
    }
    const statusInfo = statusMap[status] || { text: '未知', color: 'default' }
    return <Tag color={statusInfo.color}>{statusInfo.text}</Tag>
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '用户',
      dataIndex: 'userName',
      key: 'userName',
    },
    {
      title: '图书',
      dataIndex: 'bookTitle',
      key: 'bookTitle',
    },
    {
      title: 'ISBN',
      dataIndex: 'bookIsbn',
      key: 'bookIsbn',
    },
    {
      title: '借阅时间',
      dataIndex: 'borrowTime',
      key: 'borrowTime',
      render: (time) => time ? new Date(time).toLocaleString() : '-',
    },
    {
      title: '预计归还',
      dataIndex: 'expectedReturnTime',
      key: 'expectedReturnTime',
      render: (time) => time ? new Date(time).toLocaleString() : '-',
    },
    {
      title: '归还时间',
      dataIndex: 'returnTime',
      key: 'returnTime',
      render: (time) => time ? new Date(time).toLocaleString() : '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => getStatusTag(status),
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        record.status === 1 ? (
          <Popconfirm
            title="确定归还吗？"
            onConfirm={() => handleReturn(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button 
              type="link" 
              icon={<CheckOutlined />}
              style={{
                color: '#52c41a',
                fontWeight: 500,
                padding: '4px 8px'
              }}
            >
              归还
            </Button>
          </Popconfirm>
        ) : null
      ),
    },
  ]

  const currentUser = authService.getCurrentUser()
  const isAdmin = authService.isAdmin()

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: 700,
            margin: 0,
            marginBottom: 8,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            借阅管理{!isAdmin && ` - ${currentUser?.name || currentUser?.username}`}
          </h1>
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '14px' }}>
            管理系统中的所有借阅记录
          </p>
        </div>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={handleBorrow}
          size="large"
          style={{
            borderRadius: '12px',
            height: '40px',
            padding: '0 24px',
            fontWeight: 500,
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
          }}
        >
          借阅图书
        </Button>
      </div>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
      }}>
        <Table
          columns={columns}
          dataSource={records}
          loading={loading}
          rowKey="id"
          pagination={{
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条记录`,
            pageSizeOptions: ['10', '20', '50', '100'],
            defaultPageSize: 10
          }}
        />
      </div>
      <Modal
        title={
          <span style={{ 
            fontSize: '20px', 
            fontWeight: 600,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            借阅图书
          </span>
        }
        open={borrowModalVisible}
        onOk={handleBorrowSubmit}
        onCancel={() => setBorrowModalVisible(false)}
        okText="确认"
        cancelText="取消"
        okButtonProps={{
          style: {
            borderRadius: '8px',
            height: '40px',
            padding: '0 24px',
            fontWeight: 500
          }
        }}
        cancelButtonProps={{
          style: {
            borderRadius: '8px',
            height: '40px',
            padding: '0 24px'
          }
        }}
      >
        <Form form={form} layout="vertical">
          {isAdmin && (
            <Form.Item
              name="userId"
              label="用户ID"
              rules={[{ required: true, message: '请输入用户ID' }]}
            >
              <InputNumber min={1} style={{ width: '100%' }} />
            </Form.Item>
          )}
          <Form.Item
            name="bookId"
            label="图书ID"
            rules={[{ required: true, message: '请输入图书ID' }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="days"
            label="借阅天数"
            initialValue={30}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default BorrowManagement

