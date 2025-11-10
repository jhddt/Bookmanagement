// 认证工具函数

const AUTH_KEY = 'book_system_auth'

export const authService = {
  // 登录
  login(user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user))
  },

  // 登出
  logout() {
    localStorage.removeItem(AUTH_KEY)
  },

  // 获取当前用户
  getCurrentUser() {
    const userStr = localStorage.getItem(AUTH_KEY)
    return userStr ? JSON.parse(userStr) : null
  },

  // 检查是否已登录
  isAuthenticated() {
    return this.getCurrentUser() !== null
  },

  // 检查是否是管理员
  isAdmin() {
    const user = this.getCurrentUser()
    return user && user.role === 'admin'
  },

  // 获取用户ID
  getUserId() {
    const user = this.getCurrentUser()
    return user ? user.id : null
  }
}

