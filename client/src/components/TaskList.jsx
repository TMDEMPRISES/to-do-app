import TaskCard from './TaskCard';

function TaskList({ tasks, loading, onToggleStatus, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⏳</div>
        <h3>Loading tasks...</h3>
        <p>Fetching your tasks from the server</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📝</div>
        <h3>No tasks found</h3>
        <p>Create your first task to get started, or adjust your filters to see existing tasks.</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task, index) => (
        <TaskCard
          key={task._id}
          task={task}
          index={index}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
