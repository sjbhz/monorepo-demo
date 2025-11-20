import React, { useState } from 'react';
import { Button, Card } from '@monorepo/ui';
import { formatDate, formatCurrency, Storage } from '@monorepo/utils';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const handleSave = () => {
    Storage.set('counter', count);
    alert('数据已保存到本地存储！');
  };

  const handleLoad = () => {
    const savedCount = Storage.get<number>('counter');
    if (savedCount !== null) {
      setCount(savedCount);
      alert(`已加载保存的数据：${savedCount}`);
    } else {
      alert('没有找到保存的数据！');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 Web App</h1>
        <p>基于 Monorepo 架构的前端应用</p>
      </header>

      <main className="main">
        <Card title="计数器示例" footer={
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button onClick={handleSave} variant="secondary" size="small">
              保存到本地
            </Button>
            <Button onClick={handleLoad} variant="secondary" size="small">
              从本地加载
            </Button>
          </div>
        }>
          <div className="counter">
            <h2>当前计数：{count}</h2>
            <div className="button-group">
              <Button onClick={() => setCount(count - 1)} variant="danger">
                减少
              </Button>
              <Button onClick={() => setCount(0)} variant="secondary">
                重置
              </Button>
              <Button onClick={() => setCount(count + 1)} variant="primary">
                增加
              </Button>
            </div>
          </div>
        </Card>

        <Card title="工具函数演示">
          <div className="utils-demo">
            <div className="demo-item">
              <strong>日期格式化：</strong>
              <span>{formatDate(new Date(), 'YYYY-MM-DD HH:mm:ss')}</span>
            </div>
            <div className="demo-item">
              <strong>货币格式化：</strong>
              <span>{formatCurrency(12345.67)}</span>
            </div>
            <div className="demo-item">
              <strong>共享组件：</strong>
              <span>Button 和 Card 来自 @monorepo/ui</span>
            </div>
          </div>
        </Card>

        <Card title="技术栈">
          <ul className="tech-list">
            <li>⚡️ Vite - 快速的构建工具</li>
            <li>⚛️ React 18 - UI 框架</li>
            <li>🎨 共享 UI 组件库</li>
            <li>🛠 共享工具函数库</li>
            <li>📦 Turborepo - 构建优化</li>
            <li>🏗 PNPM Workspace - 包管理</li>
          </ul>
        </Card>
      </main>
    </div>
  );
}

export default App;

