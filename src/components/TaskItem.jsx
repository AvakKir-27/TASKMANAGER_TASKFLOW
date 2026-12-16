import { useState } from "react";
import { useTasks } from "../context/TaskContext";

const PRIORITY_CLASS = {
    'Низкий': 'low',
    'Средний': 'medium',
    'Высокий': 'high',
};

function TaskItem({ task }) {
    const { deleteTask, toggleTask, updateTask, toggleFavorite, toggleHidden } = useTasks();
    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    function handleSave() {
        if (newTitle.trim() === '') return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }

    const pc = PRIORITY_CLASS[task.priority] || 'medium';

    return (
        <div className={`task-item prio-${pc} ${task.completed ? 'is-completed' : ''}`}>
            {isEditing ? (
                <div className="task-edit-row">
                    <input
                        type="text"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                    />
                    <button className="btn-save" onClick={handleSave}>Сохранить</button>
                    <button className="btn-cancel" onClick={() => {
                        setNewTitle(task.title);
                        setIsEditing(false);
                    }}>Отменить</button>
                </div>
            ) : (
                <>
                    <div className="task-content">
                        <button
                            className={`star-btn ${task.favorite ? 'is-fav' : ''}`}
                            onClick={() => toggleFavorite(task.id)}
                            title={task.favorite ? 'Убрать из избранного' : 'В избранное'}
                        >
                            {task.hidden ? " " : task.favorite ? '★' : '☆' }
                        </button>
                        <span className={task.completed ? 'completed' : ''}>
                            {task.title}
                        </span>
                        <span className={`badge badge-${pc}`}>{task.priority}</span>
                    </div>
                    <div className="task-actions">
                        <button className="btn-edit" onClick={() => setIsEditing(true)} title="Изменить">✎</button>
                        <button className="btn-toggle" onClick={() => toggleTask(task.id)} title="Готово / вернуть">
                            {task.completed ? '↺' : '✓'}
                        </button>
                        <button className="btn-hide" onClick={() => toggleHidden(task.id)} title={task.hidden ? 'Показать' : 'Скрыть'}>
                            {task.hidden ? '👁' : '🙈'}
                        </button>
                        <button className="btn-delete" onClick={() => deleteTask(task.id)} title="Удалить">✕</button>
                    </div>
                </>
            )}
        </div>
    )
}

export default TaskItem;