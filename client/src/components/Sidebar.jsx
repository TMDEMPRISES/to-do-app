function Sidebar({ stats, activeCategory, activeStatus, onCategorySelect, onStatusSelect, onAddTask }) {
  const categories = [
    { key: 'all', label: 'All Tasks', icon: '📋' },
    { key: 'work', label: 'Work', icon: '💼' },
    { key: 'personal', label: 'Personal', icon: '🏠' },
    { key: 'shopping', label: 'Shopping', icon: '🛒' },
    { key: 'health', label: 'Health', icon: '💪' },
    { key: 'other', label: 'Other', icon: '📌' },
  ];

  const statuses = [
    { key: 'all', label: 'All', icon: '📊' },
    { key: 'todo', label: 'To Do', icon: '⭕' },
    { key: 'in-progress', label: 'In Progress', icon: '🔄' },
    { key: 'completed', label: 'Completed', icon: '✅' },
  ];

  const completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">✦</div>
        <h1>TaskFlow</h1>
      </div>

      <button className="btn btn-primary" style={{ width: '100%', marginBottom: '28px' }} onClick={onAddTask}>
        <span style={{ fontSize: '1.1rem' }}>+</span>
        New Task
      </button>

      <div className="sidebar-section">
        <div className="sidebar-section-title">Status</div>
        <nav className="sidebar-nav">
          {statuses.map(s => (
            <button
              key={s.key}
              className={`sidebar-nav-item ${activeStatus === s.key ? 'active' : ''}`}
              onClick={() => onStatusSelect(s.key)}
            >
              <span className="icon">{s.icon}</span>
              {s.label}
              {s.key === 'todo' && <span className="count">{stats.todo}</span>}
              {s.key === 'in-progress' && <span className="count">{stats.inProgress}</span>}
              {s.key === 'completed' && <span className="count">{stats.completed}</span>}
              {s.key === 'all' && <span className="count">{stats.total}</span>}
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-title">Categories</div>
        <nav className="sidebar-nav">
          {categories.map(cat => (
            <button
              key={cat.key}
              className={`sidebar-nav-item ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => onCategorySelect(cat.key)}
            >
              <span className="icon">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-stats">
        <div className="sidebar-stats-title">Progress Overview</div>
        <div className="stat-row">
          <span className="stat-label">Completion</span>
          <span className="stat-value gradient-text">{completionRate}%</span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${completionRate}%` }} />
        </div>
        {stats.highPriority > 0 && (
          <div className="stat-row" style={{ marginTop: '12px' }}>
            <span className="stat-label">🔥 High Priority</span>
            <span className="stat-value" style={{ color: 'var(--priority-high)' }}>{stats.highPriority}</span>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
