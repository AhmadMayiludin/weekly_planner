import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2, CheckCircle, Circle, Sparkles } from 'lucide-react';

const DAYS = [
    { id: 'senin', name: 'Senin', short: 'Sen' },
    { id: 'selasa', name: 'Selasa', short: 'Sel' },
    { id: 'rabu', name: 'Rabu', short: 'Rab' },
    { id: 'kamis', name: 'Kamis', short: 'Kam' },
    { id: 'jumat', name: 'Jumat', short: 'Jum' },
    { id: 'sabtu', name: 'Sabtu', short: 'Sab' },
    { id: 'minggu', name: 'Minggu', short: 'Min' },
];

const STORAGE_KEY = 'weekly-planner-tasks';

function App() {
    const [activeDay, setActiveDay] = useState('senin');
    const [tasks, setTasks] = useState({});
    const [newTask, setNewTask] = useState('');

    // Load tasks from localStorage on mount
    useEffect(() => {
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        if (savedTasks) {
            try {
                setTasks(JSON.parse(savedTasks));
            } catch (e) {
                console.error('Error loading tasks:', e);
            }
        }
    }, []);

    // Save tasks to localStorage whenever tasks change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        const task = {
            id: Date.now(),
            text: newTask.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
        };

        setTasks((prev) => ({
            ...prev,
            [activeDay]: [...(prev[activeDay] || []), task],
        }));
        setNewTask('');
    };

    const toggleTask = (taskId) => {
        setTasks((prev) => ({
            ...prev,
            [activeDay]: prev[activeDay].map((task) =>
                task.id === taskId ? { ...task, completed: !task.completed } : task
            ),
        }));
    };

    const deleteTask = (taskId) => {
        setTasks((prev) => ({
            ...prev,
            [activeDay]: prev[activeDay].filter((task) => task.id !== taskId),
        }));
    };

    const currentTasks = tasks[activeDay] || [];
    const completedCount = currentTasks.filter((t) => t.completed).length;
    const totalCount = currentTasks.length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white">
            {/* Background decorations */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-4 py-8 sm:py-12">
                {/* Header */}
                <header className="text-center mb-8 sm:mb-12">
                    <div className="inline-flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg shadow-indigo-500/30">
                            <Calendar className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                            Weekly Planner
                        </h1>
                    </div>
                    <p className="text-slate-400 text-sm sm:text-base">
                        Atur jadwal mingguanmu dengan mudah ✨
                    </p>
                </header>

                {/* Day Navigation */}
                <nav className="mb-8">
                    <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {DAYS.map((day) => {
                            const dayTasks = tasks[day.id] || [];
                            const hasIncompleteTasks = dayTasks.some((t) => !t.completed);
                            const isActive = activeDay === day.id;

                            return (
                                <button
                                    key={day.id}
                                    onClick={() => setActiveDay(day.id)}
                                    className={`relative flex-1 min-w-[60px] sm:min-w-[80px] px-3 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-medium text-sm sm:text-base transition-all duration-300 ${isActive
                                            ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/40 scale-105'
                                            : 'bg-slate-800/60 text-slate-400 hover:bg-slate-700/60 hover:text-white backdrop-blur-sm border border-slate-700/50'
                                        }`}
                                >
                                    <span className="hidden sm:block">{day.name}</span>
                                    <span className="sm:hidden">{day.short}</span>

                                    {/* Task indicator dot */}
                                    {dayTasks.length > 0 && (
                                        <span
                                            className={`absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs font-bold rounded-full ${hasIncompleteTasks
                                                    ? 'bg-amber-500 text-amber-950'
                                                    : 'bg-emerald-500 text-emerald-950'
                                                }`}
                                        >
                                            {dayTasks.length}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* Progress Bar */}
                {totalCount > 0 && (
                    <div className="mb-6 p-4 bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-slate-400">Progress hari ini</span>
                            <span className="text-sm font-medium text-indigo-400">
                                {completedCount}/{totalCount} selesai
                            </span>
                        </div>
                        <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${(completedCount / totalCount) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                )}

                {/* Add Task Form */}
                <form onSubmit={addTask} className="mb-6">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="Tambah tugas baru..."
                            className="flex-1 px-4 py-3.5 bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-xl sm:rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                        />
                        <button
                            type="submit"
                            disabled={!newTask.trim()}
                            className="px-4 sm:px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-xl sm:rounded-2xl hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 active:scale-95"
                        >
                            <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                    </div>
                </form>

                {/* Task List */}
                <div className="space-y-3">
                    {currentTasks.length === 0 ? (
                        <div className="text-center py-16">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-800/40 rounded-full mb-4">
                                <Sparkles className="w-10 h-10 text-slate-600" />
                            </div>
                            <p className="text-slate-500 text-lg">Belum ada tugas</p>
                            <p className="text-slate-600 text-sm mt-1">
                                Tambahkan tugas untuk hari {DAYS.find((d) => d.id === activeDay)?.name}
                            </p>
                        </div>
                    ) : (
                        currentTasks.map((task, index) => (
                            <div
                                key={task.id}
                                className={`group flex items-center gap-3 p-4 bg-slate-800/40 backdrop-blur-sm border rounded-xl sm:rounded-2xl transition-all duration-300 hover:bg-slate-800/60 ${task.completed
                                        ? 'border-emerald-500/30 bg-emerald-500/5'
                                        : 'border-slate-700/50'
                                    }`}
                                style={{
                                    animation: `fadeInUp 0.4s ease-out ${index * 0.05}s both`,
                                }}
                            >
                                {/* Checkbox */}
                                <button
                                    onClick={() => toggleTask(task.id)}
                                    className={`flex-shrink-0 transition-all duration-300 ${task.completed
                                            ? 'text-emerald-500 scale-110'
                                            : 'text-slate-500 hover:text-indigo-400'
                                        }`}
                                >
                                    {task.completed ? (
                                        <CheckCircle className="w-6 h-6" />
                                    ) : (
                                        <Circle className="w-6 h-6" />
                                    )}
                                </button>

                                {/* Task Text */}
                                <span
                                    className={`flex-1 text-sm sm:text-base transition-all duration-300 ${task.completed
                                            ? 'text-slate-500 line-through'
                                            : 'text-white'
                                        }`}
                                >
                                    {task.text}
                                </span>

                                {/* Delete Button */}
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="flex-shrink-0 p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer Stats */}
                {Object.keys(tasks).length > 0 && (
                    <div className="mt-12 pt-8 border-t border-slate-700/50">
                        <h3 className="text-sm font-medium text-slate-400 mb-4 text-center">
                            Ringkasan Minggu Ini
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                            <div className="text-center p-4 bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700/50">
                                <div className="text-2xl font-bold text-white">
                                    {Object.values(tasks).reduce((sum, dayTasks) => sum + dayTasks.length, 0)}
                                </div>
                                <div className="text-xs text-slate-500 mt-1">Total Tugas</div>
                            </div>
                            <div className="text-center p-4 bg-emerald-500/10 backdrop-blur-sm rounded-xl border border-emerald-500/30">
                                <div className="text-2xl font-bold text-emerald-400">
                                    {Object.values(tasks).reduce(
                                        (sum, dayTasks) => sum + dayTasks.filter((t) => t.completed).length,
                                        0
                                    )}
                                </div>
                                <div className="text-xs text-emerald-500/80 mt-1">Selesai</div>
                            </div>
                            <div className="text-center p-4 bg-amber-500/10 backdrop-blur-sm rounded-xl border border-amber-500/30">
                                <div className="text-2xl font-bold text-amber-400">
                                    {Object.values(tasks).reduce(
                                        (sum, dayTasks) => sum + dayTasks.filter((t) => !t.completed).length,
                                        0
                                    )}
                                </div>
                                <div className="text-xs text-amber-500/80 mt-1">Pending</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Custom Styles */}
            <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </div>
    );
}

export default App;
