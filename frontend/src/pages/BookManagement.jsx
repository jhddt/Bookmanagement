import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, InputNumber, message, Space, Popconfirm } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons'
import api from '../utils/api'

const BookManagement = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [searchKeyword, setSearchKeyword] = useState('')
  const [form] = Form.useForm()

  useEffect(() => {
    loadBooks()
  }, [])

  const loadBooks = async () => {
    setLoading(true)
    try {
      const result = await api.get('/books')
      if (result.code === 200) {
        setBooks(result.data || [])
      }
    } catch (error) {
      message.error('加载图书列表失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchKeyword.trim()) {
      loadBooks()
      return
    }
    setLoading(true)
    try {
      const result = await api.get(`/books/search?keyword=${searchKeyword}`)
      if (result.code === 200) {
        setBooks(result.data || [])
      }
    } catch (error) {
      message.error('搜索失败')
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingBook(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleEdit = (record) => {
    setEditingBook(record)
    form.setFieldsValue({
      ...record,
      publishDate: record.publishDate ? record.publishDate.split('T')[0] : null
    })
    setModalVisible(true)
  }

  const handleDelete = async (id) => {
    try {
      const result = await api.delete(`/books/${id}`)
      if (result.code === 200) {
        message.success('删除成功')
        loadBooks()
      } else {
        message.error(result.message || '删除失败')
      }
    } catch (error) {
      message.error('删除失败')
    }
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      let result
      if (editingBook) {
        result = await api.put('/books', { ...values, id: editingBook.id })
      } else {
        result = await api.post('/books', values)
      }
      if (result.code === 200) {
        message.success(editingBook ? '更新成功' : '添加成功')
        setModalVisible(false)
        loadBooks()
      } else {
        message.error(result.message || '操作失败')
      }
    } catch (error) {
      message.error('操作失败')
    }
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'ISBN',
      dataIndex: 'isbn',
      key: 'isbn',
    },
    {
      title: '书名',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: '出版社',
      dataIndex: 'publisher',
      key: 'publisher',
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      render: (price) => price ? `¥${price}` : '-',
    },
    {
      title: '总数量',
      dataIndex: 'totalCount',
      key: 'totalCount',
    },
    {
      title: '可借数量',
      dataIndex: 'availableCount',
      key: 'availableCount',
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record)}
            style={{
              color: '#6366f1',
              fontWeight: 500,
              padding: '4px 8px'
            }}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定删除吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button 
              type="link" 
              danger 
              icon={<DeleteOutlined />}
              style={{
                fontWeight: 500,
                padding: '4px 8px'
              }}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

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
            图书管理
          </h1>
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '14px' }}>
            管理系统中的所有图书信息
          </p>
        </div>
        <Space size="middle">
          <Input.Search
            placeholder="搜索书名、作者或ISBN"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            onSearch={handleSearch}
            allowClear
            style={{ 
              width: 320,
              borderRadius: '12px'
            }}
            size="large"
          />
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAdd}
            size="large"
            style={{
              borderRadius: '12px',
              height: '40px',
              padding: '0 24px',
              fontWeight: 500,
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
            }}
          >
            添加图书
          </Button>
        </Space>
      </div>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
      }}>
        <Table
          columns={columns}
          dataSource={books}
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
            {editingBook ? '编辑图书' : '添加图书'}
          </span>
        }
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        width={700}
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
          <Form.Item
            name="isbn"
            label="ISBN"
            rules={[{ required: true, message: '请输入ISBN' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="title"
            label="书名"
            rules={[{ required: true, message: '请输入书名' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="author" label="作者">
            <Input />
          </Form.Item>
          <Form.Item name="publisher" label="出版社">
            <Input />
          </Form.Item>
          <Form.Item name="publishDate" label="出版日期">
            <Input type="date" />
          </Form.Item>
          <Form.Item name="price" label="价格">
            <InputNumber min={0} precision={2} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="totalCount" label="总数量" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default BookManagement

