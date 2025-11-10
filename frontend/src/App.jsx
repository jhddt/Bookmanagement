import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from 'antd'
import MainLayout from './components/MainLayout'
import Login from './pages/Login'
import UserManagement from './pages/UserManagement'
import AdminManagement from './pages/AdminManagement'
import BookManagement from './pages/BookManagement'
import BorrowManagement from './pages/BorrowManagement'
import Dashboard from './pages/Dashboard'
import { authService } from './utils/auth'

const { Content } = Layout

// 受保护的路由组件
const ProtectedRoute = ({ children }) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  return children
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/users" element={<UserManagement />} />
                  <Route path="/admins" element={<AdminManagement />} />
                  <Route path="/books" element={<BookManagement />} />
                  <Route path="/borrows" element={<BorrowManagement />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App

