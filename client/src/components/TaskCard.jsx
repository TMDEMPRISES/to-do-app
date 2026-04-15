function TaskCard({ task, index, onToggleStatus, onEdit, onDelete }) {
  const categoryIcons = {
    work: '💼',
    personal: '🏠',
    shopping: '🛒',
    health: '💪',
    other: '📌'
  };

  const statusLabels = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'completed': 'Done'
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.ceil((date - now) / (1000 * 60 * 60 * 24));

    const formatted = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    if (diffDays < 0 && task.status !== 'completed') return { text: formatted, overdue: true };
    if (diffDays <= 1 && task.status !== 'completed') return { text: formatted, soon: true };
    return { text: formatted };
  };

  const dueInfo = formatDate(task.dueDate);

  return (
    <div
      className={`task-card priority-${task.priority} ${task.status === 'completed' ? 'completed' : ''}`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="task-card-header">
        <div className="task-card-badges">
          <span className={`badge badge-${task.priority}`}>
            {task.priority}
          </span>
          <span style={{
            fontSize: '0.7rem',
            padding: '4px 8px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-glass)',
            color: 'var(--text-muted)'
          }}>
            {categoryIcons[task.category]} {task.category}
          </span>
        </div>
        <div className="task-card-actions">
          <button onClick={() => onEdit(task)} title="Edit task">✏️</button>
          <button className="delete-btn" onClick={() => onDelete(task._id)} title="Delete task">🗑️</button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <div className="task-meta">
          {dueInfo && (
            <span
              className="task-meta-item"
              style={{
                color: dueInfo.overdue ? 'var(--priority-high)' : dueInfo.soon ? 'var(--priority-medium)' : undefined
              }}
            >
              <span className="icon">📅</span>
              {dueInfo.text}
              {dueInfo.overdue && ' ⚠️'}
            </span>
          )}
          <span className="task-meta-item">
            <span className="icon">🕐</span>
            {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
        <button
          className={`task-status-btn status-${task.status}`}
          onClick={() => onToggleStatus(task._id)}
          title="Click to change status"
        >
          {statusLabels[task.status]}
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
