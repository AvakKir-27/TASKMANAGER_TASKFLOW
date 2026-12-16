import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from '../components/TaskList';
import { useTasks } from "../context/TaskContext";

const PRIORITY_ORDER = { 'Высокий': 3, 'Средний': 2, 'Низкий': 1 };

function Home() {
    const { tasks, clearCompleted } = useTasks();
    const [filter, setFilter] = useState('all');       // 'all' | 'favorite'
    const [search, setSearch] = useState('');
    const [sortMode, setSortMode] = useState('newest');

    const visibleTasks = tasks.filter(t => !t.hidden);
    const completedCount = visibleTasks.filter(t => t.completed).length;

    const processedTasks = visibleTasks
        // 1. Кнопки: Все / Избранные
        .filter(task => filter === 'favorite' ? task.favorite : true)
        // 2. Поиск
        .filter(task => task.title.toLowerCase().includes(search.toLowerCase()))
        // 3. Статус из выпадающего списка (только активные / только выполненные)
        .filter(task => {
            if (sortMode === 'active')    return !task.completed;
            if (sortMode === 'completed') return task.completed;
            return true;
        })
        // 4. Сортировка
        .sort((a, b) => {
            switch (sortMode) {
                case 'newest':       return b.id - a.id;
                case 'oldest':       return a.id - b.id;
                case 'priority':     return PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
                case 'alphabet':     return a.title.localeCompare(b.title, 'ru');
                case 'active-first': return Number(a.completed) - Number(b.completed) || b.id - a.id;
                case 'active':
                case 'completed':    return b.id - a.id;
                default:             return 0;
            }
        });

    function resetAll() {
        setFilter('all');
        setSearch('');
        setSortMode('newest');
    }

    return (
        <main className="container">
            <h1>Мои задачи</h1>
            <p className="page-subtitle">Планируй, отмечай важное и не забывай про мелочи</p>

            <TaskForm />

            <div className="search-wrap">
                <input
                    className="search"
                    type="text"
                    placeholder="Поиск задач..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                {search && (
                    <button
                        className="search-clear"
                        onClick={() => setSearch('')}
                        title="Очистить поиск"
                    >×</button>
                )}
            </div>

            <div className="toolbar">
                <div className="filters">
                    <button
                        className={filter === 'all' ? 'active' : ''}
                        onClick={() => setFilter('all')}
                    >Все</button>
                    <button
                        className={filter === 'favorite' ? 'active' : ''}
                        onClick={() => setFilter('favorite')}
                    >★ Избранные</button>
                </div>

                <div className="sort-box">
                    <label htmlFor="sort">Сортировка:</label>
                    <select
                        id="sort"
                        value={sortMode}
                        onChange={e => setSortMode(e.target.value)}
                    >
                        <optgroup label="Сортировка">
                            <option value="newest">Сначала новые</option>
                            <option value="oldest">Сначала старые</option>
                            <option value="priority">По приоритету</option>
                            <option value="alphabet">По алфавиту</option>
                            <option value="active-first">Активные сначала</option>
                        </optgroup>
                        <optgroup label="Показать только">
                            <option value="active">Только активные</option>
                            <option value="completed">Только выполненные</option>
                        </optgroup>
                    </select>
                </div>
            </div>

            {(filter !== 'all' || search || sortMode !== 'newest') && (
                <button className="btn-reset" onClick={resetAll}>
                    Сбросить фильтры
                </button>
            )}

            <TaskList tasks={processedTasks} />

            {completedCount > 0 && (
                <button
                    className="btn-clear-completed"
                    onClick={() => {
                        if (window.confirm(`Удалить выполненные задачи (${completedCount})?`)) {
                            clearCompleted();
                        }
                    }}
                >
                    Удалить выполненные ({completedCount})
                </button>
            )}
        </main>
    )
}

export default Home;