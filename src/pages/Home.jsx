import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from '../components/TaskList';
import { useTasks } from "../context/TaskContext";

function Home() {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const visibleTasks = tasks.filter(t => !t.hidden);

    const filteredTasks = visibleTasks.filter(task => {
        const matchesFilter =
            filter === 'all' ||
            (filter === 'active' && !task.completed) ||
            (filter === 'completed' && task.completed) ||
            (filter === 'favorite' && task.favorite);
        const matchesSearch = task.title
            .toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <main className="container">
            <h1>Мои задачи</h1>
            <p className="page-subtitle">Планируй, отмечай важное и не забывай про мелочи</p>
            <TaskForm />
            <input className="search" type="text"
                placeholder="Поиск задач..."
                value={search}
                onChange={e => setSearch(e.target.value)} />
            <div className="filters">
                <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Все</button>
                <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Активные</button>
                <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Выполненные</button>
                <button className={filter === 'favorite' ? 'active' : ''} onClick={() => setFilter('favorite')}>★ Избранные</button>
            </div>
            <TaskList tasks={filteredTasks} />
        </main>
    )
}

export default Home;