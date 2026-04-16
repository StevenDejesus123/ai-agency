import { useState } from 'react';
import { Plus, Check, Trash2, Calendar, Tag, MoreVertical, Circle, CheckCircle2 } from 'lucide-react';

const mockTasks = [
  { id: 1, title: 'Review Q2 financial reports', completed: false, dueDate: '2026-04-16', priority: 'high', tags: ['Work', 'Finance'] },
  { id: 2, title: 'Schedule dentist appointment', completed: false, dueDate: '2026-04-18', priority: 'medium', tags: ['Personal'] },
  { id: 3, title: 'Buy groceries for the week', completed: false, dueDate: '2026-04-15', priority: 'low', tags: ['Personal'] },
  { id: 4, title: 'Prepare presentation slides', completed: false, dueDate: '2026-04-17', priority: 'high', tags: ['Work'] },
  { id: 5, title: 'Call mom', completed: false, dueDate: '2026-04-15', priority: 'medium', tags: ['Personal'] },
  { id: 6, title: 'Finish reading project proposal', completed: true, dueDate: '2026-04-14', priority: 'medium', tags: ['Work'] },
  { id: 7, title: 'Submit expense report', completed: true, dueDate: '2026-04-13', priority: 'low', tags: ['Work'] },
];

export function TaskBoard() {
  const [tasks, setTasks] = useState(mockTasks);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('active');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeTasks = tasks.filter((t) => !t.completed).length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  const handleToggleTask = (id: number) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      const newTask = {
        id: Math.max(...tasks.map(t => t.id)) + 1,
        title: newTaskTitle,
        completed: false,
        dueDate: new Date().toISOString().split('T')[0],
        priority: 'medium' as const,
        tags: []
      };
      setTasks([newTask, ...tasks]);
      setNewTaskTitle('');
    }
  };

  return (
    <div className="max-w-[900px] mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
        <p className="text-muted-foreground">Your personal task list</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Tasks" value={tasks.length.toString()} color="cyan" />
        <StatCard label="Active" value={activeTasks.toString()} color="purple" />
        <StatCard label="Completed" value={completedTasks.toString()} color="emerald" />
      </div>

      <div className="glass-card rounded-2xl border border-white/10 p-6">
        <div className="flex items-center gap-2 mb-6">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
          />
          <button
            onClick={handleAddTask}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          <FilterButton
            active={filter === 'all'}
            onClick={() => setFilter('all')}
            label="All"
            count={tasks.length}
          />
          <FilterButton
            active={filter === 'active'}
            onClick={() => setFilter('active')}
            label="Active"
            count={activeTasks}
          />
          <FilterButton
            active={filter === 'completed'}
            onClick={() => setFilter('completed')}
            label="Completed"
            count={completedTasks}
          />
        </div>

        <div className="space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <Circle className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">
                {filter === 'completed' ? 'No completed tasks yet' : 'No tasks yet. Add one above!'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={() => handleToggleTask(task.id)}
                onDelete={() => handleDeleteTask(task.id)}
              />
            ))
          )}
        </div>

        {filter !== 'completed' && completedTasks > 0 && (
          <div className="mt-6 pt-6 border-t border-white/10">
            <button
              onClick={() => setTasks(tasks.filter(t => !t.completed))}
              className="text-sm text-muted-foreground hover:text-red-400 transition-colors"
            >
              Clear {completedTasks} completed {completedTasks === 1 ? 'task' : 'tasks'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
  };

  return (
    <div className={`glass-card rounded-xl p-4 border bg-gradient-to-br ${colors[color as keyof typeof colors]}`}>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function FilterButton({ active, onClick, label, count }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        active
          ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400'
          : 'bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/10'
      }`}
    >
      {label} ({count})
    </button>
  );
}

function TaskItem({ task, onToggle, onDelete }: any) {
  const priorityColors = {
    high: 'text-red-400',
    medium: 'text-amber-400',
    low: 'text-blue-400',
  };

  const isOverdue = new Date(task.dueDate) < new Date() && !task.completed;

  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
      task.completed
        ? 'bg-white/5 border-white/10 opacity-60'
        : 'bg-gradient-to-r from-white/5 to-transparent border-white/10 hover:border-cyan-500/30'
    }`}>
      <button
        onClick={onToggle}
        className="flex-shrink-0 transition-all"
      >
        {task.completed ? (
          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
        ) : (
          <Circle className="w-6 h-6 text-muted-foreground hover:text-cyan-400 transition-colors" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <h3 className={`text-sm font-medium mb-1 ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
          {task.title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span className={isOverdue ? 'text-red-400' : ''}>
              {task.dueDate}
              {isOverdue && ' (Overdue)'}
            </span>
          </div>
          <span className={`px-2 py-0.5 rounded ${priorityColors[task.priority as keyof typeof priorityColors]}`}>
            {task.priority}
          </span>
          {task.tags.length > 0 && (
            <div className="flex items-center gap-1">
              <Tag className="w-3 h-3" />
              {task.tags.map((tag: string, i: number) => (
                <span key={i} className="px-2 py-0.5 rounded bg-white/10">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onDelete}
          className="p-2 hover:bg-red-500/20 rounded-lg transition-all text-muted-foreground hover:text-red-400"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
