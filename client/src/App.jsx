import { useState, useEffect, useCallback } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, inProgress: 0, todo: 0, highPriority: 0 });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Filters
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const fetchTasks = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (priorityFilter !== 'all') params.set('priority', priorityFilter);
      if (categoryFilter !== 'all') params.set('category', categoryFilter);
      if (searchQuery) params.set('search', searchQuery);
      if (sortBy) params.set('sort', sortBy);

      const res = await fetch(`${API_URL}/tasks?${params}`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      showToast('Failed to fetch tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, priorityFilter, categoryFilter, searchQuery, sortBy, showToast]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/tasks/stats`);
      const data = await res.json();
      setStats(data);
    } catch {
      // silently fail stats
    }
  }, []);

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [fetchTasks, fetchStats]);

  const handleCreateTask = async (taskData) => {
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      if (!res.ok) throw new Error('Failed to create');
      setShowForm(false);
      fetchTasks();
      fetchStats();
      showToast('Task created successfully! ✨');
    } catch {
      showToast('Failed to create task', 'error');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const res = await fetch(`${API_URL}/tasks/${editingTask._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      if (!res.ok) throw new Error('Failed to update');
      setShowForm(false);
      setEditingTask(null);
      fetchTasks();
      fetchStats();
      showToast('Task updated successfully! ✅');
    } catch {
      showToast('Failed to update task', 'error');
    }
  };

  const handleToggleStatus = async (taskId) => {
    try {
      const res = await fetch(`${API_URL}/tasks/${taskId}/status`, { method: 'PATCH' });
      if (!res.ok) throw new Error('Failed to toggle');
      fetchTasks();
      fetchStats();
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const res = await fetch(`${API_URL}/tasks/${taskId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      fetchTasks();
      fetchStats();
      showToast('Task deleted 🗑️');
    } catch {
      showToast('Failed to delete task', 'error');
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleCategorySelect = (category) => {
    setCategoryFilter(category);
  };

  const handleStatusSelect = (status) => {
    setStatusFilter(status);
    setPriorityFilter('all');
  };

  return (
    <div className="app">
      <Sidebar
        stats={stats}
        activeCategory={categoryFilter}
        activeStatus={statusFilter}
        onCategorySelect={handleCategorySelect}
        onStatusSelect={handleStatusSelect}
        onAddTask={() => setShowForm(true)}
      />

      <div className="main-content">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddTask={() => setShowForm(true)}
        />

        <div className="content-area">
          <TaskFilter
            statusFilter={statusFilter}
            priorityFilter={priorityFilter}
            sortBy={sortBy}
            onStatusChange={setStatusFilter}
            onPriorityChange={setPriorityFilter}
            onSortChange={setSortBy}
          />

          <TaskList
            tasks={tasks}
            loading={loading}
            onToggleStatus={handleToggleStatus}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        </div>
      </div>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onClose={handleCloseForm}
        />
      )}

      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span>{toast.type === 'success' ? '✓' : '✕'}</span>
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
