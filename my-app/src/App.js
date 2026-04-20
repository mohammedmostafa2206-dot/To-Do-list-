import { useState } from 'react';
import './App.css';

const PRIORITY_LABELS = { low: 'منخفضة', med: 'متوسطة', high: 'عالية' };

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('low');
  const [filter, setFilter] = useState('all');

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos([{ id: Date.now(), text, completed: false, priority }, ...todos]);
    setInput('');
  };

  const toggleTodo = (id) =>
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const deleteTodo = (id) =>
    setTodos(todos.filter(t => t.id !== id));

  const clearDone = () =>
    setTodos(todos.filter(t => !t.completed));

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    if (filter === 'high') return t.priority === 'high';
    return true;
  });

  const total = todos.length;
  const done = todos.filter(t => t.completed).length;
  const left = total - done;
  const progress = total ? Math.round((done / total) * 100) : 0;

  const today = new Date().toLocaleDateString('ar-EG', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="app">
      {/* Header */}
      <div className="header">
        <h1>قائمة المهام</h1>
        <p className="date">{today}</p>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat"><span className="stat-num">{total}</span><span className="stat-label">الكل</span></div>
        <div className="stat"><span className="stat-num">{done}</span><span className="stat-label">منتهية</span></div>
        <div className="stat"><span className="stat-num">{left}</span><span className="stat-label">متبقية</span></div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Add Todo */}
      <div className="add-area">
        <div className="add-row">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
            placeholder="أضف مهمة جديدة..."
          />
          <button className="btn-add" onClick={addTodo}>إضافة</button>
        </div>
        <div className="priority-row">
          <span className="priority-label">الأولوية:</span>
          {['low', 'med', 'high'].map(p => (
            <button
              key={p}
              className={`pri-btn ${priority === p ? `active-${p}` : ''}`}
              onClick={() => setPriority(p)}
            >
              {PRIORITY_LABELS[p]}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        {[
          { key: 'all', label: 'الكل' },
          { key: 'active', label: 'نشطة' },
          { key: 'done', label: 'منتهية' },
          { key: 'high', label: 'عالية الأولوية' },
        ].map(f => (
          <button
            key={f.key}
            className={`filter-btn ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filtered.length === 0 ? (
          <p className="empty">لا توجد مهام هنا</p>
        ) : (
          filtered.map(t => (
            <div key={t.id} className={`todo-item ${t.completed ? 'done' : ''}`}>
              <button
                className={`check-btn ${t.completed ? 'checked' : ''}`}
                onClick={() => toggleTodo(t.id)}
              >
                {t.completed && (
                  <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="1.5,5 4,7.5 8.5,2.5" />
                  </svg>
                )}
              </button>
              <span className="todo-text">{t.text}</span>
              <span className={`pri-badge pri-${t.priority}`}>
                {PRIORITY_LABELS[t.priority]}
              </span>
              <button className="delete-btn" onClick={() => deleteTodo(t.id)}>✕</button>
            </div>
          ))
        )}
      </div>

      {done > 0 && (
        <button className="clear-btn" onClick={clearDone}>
          مسح المنتهية
        </button>
      )}
    </div>
  );
}

export default App;