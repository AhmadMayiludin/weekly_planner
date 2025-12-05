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
    const totalAllTasks = Object.values(tasks).reduce((sum, dayTasks) => sum + dayTasks.length, 0);
    const totalCompleted = Object.values(tasks).reduce((sum, dayTasks) => sum + dayTasks.filter((t) => t.completed).length, 0);
    const totalPending = totalAllTasks - totalCompleted;

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #312e81 100%)',
            color: 'white',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            padding: '32px 16px',
            boxSizing: 'border-box'
        }}>
            {/* Background Glow */}
            <div style={{
                position: 'fixed',
                top: '20%',
                left: '10%',
                width: '300px',
                height: '300px',
                background: 'rgba(99, 102, 241, 0.15)',
                borderRadius: '50%',
                filter: 'blur(100px)',
                pointerEvents: 'none'
            }} />
            <div style={{
                position: 'fixed',
                bottom: '10%',
                right: '10%',
                width: '400px',
                height: '400px',
                background: 'rgba(139, 92, 246, 0.1)',
                borderRadius: '50%',
                filter: 'blur(100px)',
                pointerEvents: 'none'
            }} />

            <div style={{
                maxWidth: '600px',
                margin: '0 auto',
                position: 'relative',
                zIndex: 10
            }}>
                {/* Header */}
                <header style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '12px' }}>
                        <div style={{
                            padding: '12px',
                            background: 'linear-gradient(135deg, #6366f1 0%, #9333ea 100%)',
                            borderRadius: '16px',
                            boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)'
                        }}>
                            <Calendar size={32} color="white" />
                        </div>
                        <h1 style={{
                            fontSize: '32px',
                            fontWeight: 'bold',
                            background: 'linear-gradient(90deg, white, #c7d2fe, #ddd6fe)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            margin: 0
                        }}>
                            Weekly Planner
                        </h1>
                    </div>
                    <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>
                        Atur jadwal mingguanmu dengan mudah ✨
                    </p>
                </header>

                {/* Day Navigation */}
                <nav style={{
                    display: 'flex',
                    gap: '8px',
                    marginBottom: '24px',
                    overflowX: 'auto',
                    paddingBottom: '8px'
                }}>
                    {DAYS.map((day) => {
                        const dayTasks = tasks[day.id] || [];
                        const hasIncompleteTasks = dayTasks.some((t) => !t.completed);
                        const isActive = activeDay === day.id;

                        return (
                            <button
                                key={day.id}
                                onClick={() => setActiveDay(day.id)}
                                style={{
                                    position: 'relative',
                                    flex: 1,
                                    minWidth: '70px',
                                    padding: '12px 8px',
                                    borderRadius: '12px',
                                    border: isActive ? 'none' : '1px solid rgba(71, 85, 105, 0.5)',
                                    background: isActive
                                        ? 'linear-gradient(135deg, #6366f1 0%, #9333ea 100%)'
                                        : 'rgba(30, 41, 59, 0.6)',
                                    color: isActive ? 'white' : '#94a3b8',
                                    fontWeight: '600',
                                    fontSize: '14px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    transform: isActive ? 'scale(1.05)' : 'scale(1)',
                                    boxShadow: isActive ? '0 8px 25px rgba(99, 102, 241, 0.4)' : 'none'
                                }}
                            >
                                {day.short}
                                {dayTasks.length > 0 && (
                                    <span style={{
                                        position: 'absolute',
                                        top: '-6px',
                                        right: '-6px',
                                        width: '20px',
                                        height: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '11px',
                                        fontWeight: 'bold',
                                        borderRadius: '50%',
                                        background: hasIncompleteTasks ? '#f59e0b' : '#10b981',
                                        color: hasIncompleteTasks ? '#78350f' : '#064e3b'
                                    }}>
                                        {dayTasks.length}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* Progress Bar */}
                {totalCount > 0 && (
                    <div style={{
                        marginBottom: '24px',
                        padding: '16px',
                        background: 'rgba(30, 41, 59, 0.4)',
                        backdropFilter: 'blur(8px)',
                        borderRadius: '16px',
                        border: '1px solid rgba(71, 85, 105, 0.5)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '14px', color: '#94a3b8' }}>Progress hari ini</span>
                            <span style={{ fontSize: '14px', fontWeight: '600', color: '#818cf8' }}>
                                {completedCount}/{totalCount} selesai
                            </span>
                        </div>
                        <div style={{
                            height: '8px',
                            background: 'rgba(71, 85, 105, 0.5)',
                            borderRadius: '999px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '100%',
                                width: `${(completedCount / totalCount) * 100}%`,
                                background: 'linear-gradient(90deg, #6366f1, #a855f7)',
                                borderRadius: '999px',
                                transition: 'width 0.5s ease'
                            }} />
                        </div>
                    </div>
                )}

                {/* Add Task Form */}
                <form onSubmit={addTask} style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="Tambah tugas baru..."
                        style={{
                            flex: 1,
                            padding: '14px 16px',
                            background: 'rgba(30, 41, 59, 0.6)',
                            border: '1px solid rgba(71, 85, 105, 0.5)',
                            borderRadius: '12px',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                    />
                    <button
                        type="submit"
                        disabled={!newTask.trim()}
                        style={{
                            padding: '14px 20px',
                            background: newTask.trim()
                                ? 'linear-gradient(135deg, #6366f1 0%, #9333ea 100%)'
                                : 'rgba(71, 85, 105, 0.5)',
                            border: 'none',
                            borderRadius: '12px',
                            color: 'white',
                            cursor: newTask.trim() ? 'pointer' : 'not-allowed',
                            boxShadow: newTask.trim() ? '0 8px 25px rgba(99, 102, 241, 0.3)' : 'none',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <Plus size={20} />
                    </button>
                </form>

                {/* Task List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {currentTasks.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '80px',
                                height: '80px',
                                background: 'rgba(30, 41, 59, 0.4)',
                                borderRadius: '50%',
                                marginBottom: '16px'
                            }}>
                                <Sparkles size={40} color="#475569" />
                            </div>
                            <p style={{ color: '#64748b', fontSize: '18px', margin: '0 0 4px 0' }}>Belum ada tugas</p>
                            <p style={{ color: '#475569', fontSize: '14px', margin: 0 }}>
                                Tambahkan tugas untuk hari {DAYS.find((d) => d.id === activeDay)?.name}
                            </p>
                        </div>
                    ) : (
                        currentTasks.map((task) => (
                            <div
                                key={task.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '16px',
                                    background: task.completed
                                        ? 'rgba(16, 185, 129, 0.1)'
                                        : 'rgba(30, 41, 59, 0.4)',
                                    border: task.completed
                                        ? '1px solid rgba(16, 185, 129, 0.3)'
                                        : '1px solid rgba(71, 85, 105, 0.5)',
                                    borderRadius: '12px',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <button
                                    onClick={() => toggleTask(task.id)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        padding: 0,
                                        cursor: 'pointer',
                                        color: task.completed ? '#10b981' : '#64748b',
                                        transition: 'all 0.3s ease',
                                        display: 'flex'
                                    }}
                                >
                                    {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                                </button>
                                <span style={{
                                    flex: 1,
                                    fontSize: '14px',
                                    color: task.completed ? '#64748b' : 'white',
                                    textDecoration: task.completed ? 'line-through' : 'none',
                                    transition: 'all 0.3s ease'
                                }}>
                                    {task.text}
                                </span>
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        padding: '8px',
                                        cursor: 'pointer',
                                        color: '#64748b',
                                        borderRadius: '8px',
                                        transition: 'all 0.3s ease',
                                        display: 'flex'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = '#ef4444';
                                        e.target.style.background = 'rgba(239, 68, 68, 0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = '#64748b';
                                        e.target.style.background = 'none';
                                    }}
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Weekly Stats */}
                {totalAllTasks > 0 && (
                    <div style={{
                        marginTop: '48px',
                        paddingTop: '32px',
                        borderTop: '1px solid rgba(71, 85, 105, 0.5)'
                    }}>
                        <h3 style={{
                            fontSize: '14px',
                            fontWeight: '500',
                            color: '#94a3b8',
                            textAlign: 'center',
                            marginBottom: '16px'
                        }}>
                            Ringkasan Minggu Ini
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                            <div style={{
                                textAlign: 'center',
                                padding: '16px',
                                background: 'rgba(30, 41, 59, 0.4)',
                                borderRadius: '12px',
                                border: '1px solid rgba(71, 85, 105, 0.5)'
                            }}>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>{totalAllTasks}</div>
                                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Total Tugas</div>
                            </div>
                            <div style={{
                                textAlign: 'center',
                                padding: '16px',
                                background: 'rgba(16, 185, 129, 0.1)',
                                borderRadius: '12px',
                                border: '1px solid rgba(16, 185, 129, 0.3)'
                            }}>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#34d399' }}>{totalCompleted}</div>
                                <div style={{ fontSize: '12px', color: 'rgba(16, 185, 129, 0.8)', marginTop: '4px' }}>Selesai</div>
                            </div>
                            <div style={{
                                textAlign: 'center',
                                padding: '16px',
                                background: 'rgba(245, 158, 11, 0.1)',
                                borderRadius: '12px',
                                border: '1px solid rgba(245, 158, 11, 0.3)'
                            }}>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fbbf24' }}>{totalPending}</div>
                                <div style={{ fontSize: '12px', color: 'rgba(245, 158, 11, 0.8)', marginTop: '4px' }}>Pending</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
