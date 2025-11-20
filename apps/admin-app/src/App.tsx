import React, { useState } from 'react';
import { Button, Card } from '@monorepo/ui';
import { formatDate, isValidEmail, isValidPhone } from '@monorepo/utils';
import './App.css';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

function App() {
  const [users] = useState<User[]>([
    {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com',
      phone: '13800138000',
      createdAt: '2024-01-15 10:30:00',
    },
    {
      id: 2,
      name: '李四',
      email: 'lisi@example.com',
      phone: '13900139000',
      createdAt: '2024-01-20 14:20:00',
    },
    {
      id: 3,
      name: '王五',
      email: 'wangwu@example.com',
      phone: '13700137000',
      createdAt: '2024-02-01 09:15:00',
    },
  ]);

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const validateInput = () => {
    const emailValid = isValidEmail(email);
    const phoneValid = isValidPhone(phone);

    let message = '验证结果：\n';
    message += `邮箱 "${email}": ${emailValid ? '✅ 有效' : '❌ 无效'}\n`;
    message += `手机 "${phone}": ${phoneValid ? '✅ 有效' : '❌ 无效'}`;
    alert(message);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🛠 Admin App</h1>
        <p>管理后台 - Monorepo架构</p>
      </header>

      <main className="main">
        <Card title="用户管理">
          <div className="table-container">
            <table className="user-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>姓名</th>
                  <th>邮箱</th>
                  <th>手机号</th>
                  <th>创建时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.createdAt}</td>
                    <td>
                      <div className="action-buttons">
                        <Button size="small" variant="primary">
                          编辑
                        </Button>
                        <Button size="small" variant="danger">
                          删除
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="表单验证工具">
          <div className="form-container">
            <div className="form-group">
              <label>邮箱地址：</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="输入邮箱地址"
                className="input"
              />
            </div>
            <div className="form-group">
              <label>手机号码：</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="输入手机号码"
                className="input"
              />
            </div>
            <Button onClick={validateInput} variant="primary">
              验证输入
            </Button>
          </div>
        </Card>

        <Card title="系统信息">
          <div className="info-container">
            <div className="info-item">
              <span className="label">当前时间：</span>
              <span className="value">{formatDate(new Date(), 'YYYY-MM-DD HH:mm:ss')}</span>
            </div>
            <div className="info-item">
              <span className="label">用户总数：</span>
              <span className="value">{users.length} 人</span>
            </div>
            <div className="info-item">
              <span className="label">共享组件：</span>
              <span className="value">@monorepo/ui</span>
            </div>
            <div className="info-item">
              <span className="label">工具函数：</span>
              <span className="value">@monorepo/utils</span>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}

export default App;

