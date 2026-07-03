import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('all');
  const [jokeCount, setJokeCount] = useState(0);
  const [newJoke, setNewJoke] = useState('');
  const [newCategory, setNewCategory] = useState('段子');
  const [activeTab, setActiveTab] = useState('display');

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  // 获取随机笑话
  const fetchRandomJoke = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/jokes/random`);
      setJoke(response.data);
      setJokeCount(jokeCount + 1);
    } catch (error) {
      console.error('获取笑话失败:', error);
      setJoke({ content: '获取笑话失败，请检查网络连接' });
    } finally {
      setLoading(false);
    }
  };

  // 按分类获取笑话
  const fetchJokeByCategory = async (cat) => {
    setLoading(true);
    try {
      if (cat === 'all') {
        const response = await axios.get(`${API_URL}/jokes`);
        const randomJoke = response.data[Math.floor(Math.random() * response.data.length)];
        setJoke(randomJoke);
      } else {
        const response = await axios.get(`${API_URL}/jokes/category/${cat}`);
        const randomJoke = response.data[Math.floor(Math.random() * response.data.length)];
        setJoke(randomJoke);
      }
      setCategory(cat);
      setJokeCount(jokeCount + 1);
    } catch (error) {
      console.error('获取分类笑话失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 点赞
  const likeJoke = async () => {
    if (!joke) return;
    try {
      const response = await axios.post(`${API_URL}/jokes/${joke._id}/like`);
      setJoke(response.data);
    } catch (error) {
      console.error('点赞失败:', error);
    }
  };

  // 复制笑话
  const copyJoke = () => {
    if (joke) {
      navigator.clipboard.writeText(joke.content);
      alert('✅ 笑话已复制到剪贴板！');
    }
  };

  // 投稿笑话
  const submitJoke = async (e) => {
    e.preventDefault();
    if (!newJoke.trim()) {
      alert('请输入笑话内容');
      return;
    }
    try {
      const response = await axios.post(`${API_URL}/jokes`, {
        content: newJoke,
        category: newCategory,
      });
      alert('✅ 投稿成功！感谢你的贡献！');
      setNewJoke('');
      setJoke(response.data);
      setJokeCount(jokeCount + 1);
    } catch (error) {
      alert('❌ 投稿失败，请重试');
      console.error('投稿失败:', error);
    }
  };

  // 页面加载时获取一个笑话
  useEffect(() => {
    fetchRandomJoke();
  }, []);

  const categories = ['all', '冷笑话', '段子', '生活', '职场', '爱情', '技术'];

  return (
    <div className="container">
      <div className="main-card">
        <h1 className="title">😂 笑话生成器</h1>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'display' ? 'active' : ''}`}
            onClick={() => setActiveTab('display')}
          >
            🎭 笑话广场
          </button>
          <button
            className={`tab ${activeTab === 'submit' ? 'active' : ''}`}
            onClick={() => setActiveTab('submit')}
          >
            ✍️ 我要投稿
          </button>
        </div>

        {activeTab === 'display' && (
          <>
            <div className="category-filter">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => fetchJokeByCategory(cat)}
                >
                  {cat === 'all' ? '全部' : cat}
                </button>
              ))}
            </div>

            <div className="joke-display">
              {loading ? (
                <div className="loading">加载中...</div>
              ) : joke ? (
                <p>{joke.content}</p>
              ) : (
                <p>点击按钮获取笑话</p>
              )}
            </div>

            {joke && (
              <div className="joke-info">
                <span className="category-tag">{joke.category}</span>
                <span className="likes">👍 {joke.likes || 0}</span>
              </div>
            )}

            <div className="button-group">
              <button
                className="btn btn-primary"
                onClick={fetchRandomJoke}
                disabled={loading}
              >
                {loading ? '加载中...' : '获取笑话'}
              </button>
              <button className="btn btn-secondary" onClick={likeJoke}>
                👍 点赞
              </button>
              <button className="btn btn-secondary" onClick={copyJoke}>
                📋 复制
              </button>
            </div>

            <div className="stats">
              <p>已浏览笑话: <strong>{jokeCount}</strong> 个</p>
            </div>
          </>
        )}

        {activeTab === 'submit' && (
          <form onSubmit={submitJoke} className="submit-form">
            <div className="form-group">
              <label>笑话分类:</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              >
                <option>冷笑话</option>
                <option>段子</option>
                <option>生活</option>
                <option>职场</option>
                <option>爱情</option>
                <option>技术</option>
              </select>
            </div>

            <div className="form-group">
              <label>笑话内容:</label>
              <textarea
                value={newJoke}
                onChange={(e) => setNewJoke(e.target.value)}
                placeholder="请输入你的笑话..."
                rows="6"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              🚀 投稿笑话
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
