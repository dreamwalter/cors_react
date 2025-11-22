import React, { useState, useEffect } from 'react'

const API_BASE = 'http://localhost:8080/api'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  })
  const [editingId, setEditingId] = useState(null)

  // 取得所有用戶
  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/users`)
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error('取得用戶失敗:', error)
      alert('取得用戶失敗，請確認後端伺服器是否啟動')
    } finally {
      setLoading(false)
    }
  }

  // 創建或更新用戶
  const saveUser = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.age) {
      alert('請填寫所有欄位')
      return
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age)
    }

    try {
      if (editingId) {
        // 更新用戶
        const response = await fetch(`${API_BASE}/users/${editingId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(userData),
        })
        if (response.ok) {
          alert('用戶更新成功！')
        }
      } else {
        // 創建用戶
        const response = await fetch(`${API_BASE}/users`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(userData),
        })
        if (response.ok) {
          alert('用戶創建成功！')
        }
      }
      
      resetForm()
      fetchUsers()
    } catch (error) {
      console.error('保存用戶失敗:', error)
      alert('保存用戶失敗')
    }
  }

  // 刪除用戶
  const deleteUser = async (id) => {
    if (!confirm('確定要刪除這個用戶嗎？')) return

    try {
      const response = await fetch(`${API_BASE}/users/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        alert('用戶刪除成功！')
        fetchUsers()
      }
    } catch (error) {
      console.error('刪除用戶失敗:', error)
      alert('刪除用戶失敗')
    }
  }

  // 編輯用戶
  const editUser = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age.toString()
    })
    setEditingId(user.id)
  }

  // 重置表單
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      age: ''
    })
    setEditingId(null)
  }

  // 載入時取得用戶列表
  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 標題 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            用戶管理系統
          </h1>
          <p className="text-gray-600">React + Tailwind + Rust API</p>
        </div>

        {/* 表單 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? '編輯用戶' : '創建新用戶'}
          </h2>
          <form onSubmit={saveUser} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                姓名
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="輸入姓名"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                電子郵件
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="輸入電子郵件"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                年齡
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="輸入年齡"
              />
            </div>
            <div className="md:col-span-3 flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {editingId ? '更新用戶' : '創建用戶'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  取消編輯
                </button>
              )}
            </div>
          </form>
        </div>

        {/* 用戶列表 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">用戶列表</h2>
              <button
                onClick={fetchUsers}
                disabled={loading}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
              >
                {loading ? '載入中...' : '重新載入'}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">載入中...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              暫無用戶資料
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      姓名
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      電子郵件
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      年齡
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      操作
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {user.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user.age}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => editUser(user)}
                          className="text-blue-600 hover:text-blue-900 mr-4"
                        >
                          編輯
                        </button>
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          刪除
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App