function TaskFilter({ statusFilter, priorityFilter, sortBy, onStatusChange, onPriorityChange, onSortChange }) {
  const statuses = [
    { key: 'all', label: 'All' },
    { key: 'todo', label: 'To Do' },
    { key: 'in-progress', label: 'In Progress' },
    { key: 'completed', label: 'Completed' },
  ];

  const priorities = [
    { key: 'all', label: 'All Priority' },
    { key: 'high', label: '🔴 High' },
    { key: 'medium', label: '🟡 Medium' },
    { key: 'low', label: '🟢 Low' },
  ];

  return (
    <div className="filter-bar">
      {statuses.map(s => (
        <button
          key={s.key}
          className={`filter-chip ${statusFilter === s.key ? 'active' : ''}`}
          onClick={() => onStatusChange(s.key)}
        >
          {s.label}
        </button>
      ))}

      <span style={{ width: '1px', height: '24px', background: 'var(--border-glass)', margin: '0 4px' }} />

      {priorities.map(p => (
        <button
          key={p.key}
          className={`filter-chip ${priorityFilter === p.key ? 'active' : ''}`}
          onClick={() => onPriorityChange(p.key)}
        >
          {p.label}
        </button>
      ))}

      <div className="filter-sort">
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="createdAt">Newest First</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="title">Alphabetical</option>
        </select>
      </div>
    </div>
  );
}

export default TaskFilter;
