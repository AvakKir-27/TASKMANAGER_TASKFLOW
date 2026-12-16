import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    })

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    function addTask(title, priority) {
        const newTask = {
            id: Date.now(),
            title,
            priority,
            completed: false,
            favorite: false,   // ← новое
            hidden: false      // ← новое
        };
        setTasks([...tasks, newTask]);
    }
    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
    }
    function toggleTask(id) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    }
    function updateTask(id, newTitle) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, title: newTitle } : task
        ));
    }
    function toggleFavorite(id) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, favorite: !task.favorite } : task
        ));
    }
    function toggleHidden(id) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, hidden: !task.hidden } : task
        ));
    }

    function clearCompleted() {
        setTasks(tasks.filter(task => !task.completed));
    }

    return (
        <TaskContext.Provider value={{
            tasks,
            addTask,
            deleteTask,
            toggleTask,
            updateTask,
            toggleFavorite,
            toggleHidden,
            clearCompleted
        }}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}