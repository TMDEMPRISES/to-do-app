function Header({ searchQuery, onSearchChange, onAddTask }) {
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good Morning' : now.getHours() < 18 ? 'Good Afternoon' : 'Good Evening';
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <header className="header">
      <div className="header-left">
        <span className="header-greeting">{greeting} 👋 — {dateStr}</span>
        <h2 className="header-title">
          My <span className="gradient-text">Tasks</span>
        </h2>
      </div>
      <div className="header-right">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            id="search-input"
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <button id="add-task-btn" className="add-task-btn" onClick={onAddTask}>
          <span>+</span> Add Task
        </button>
      </div>
    </header>
  );
}

export default Header;
