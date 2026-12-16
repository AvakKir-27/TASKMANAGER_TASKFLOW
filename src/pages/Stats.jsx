import { useTasks } from "../context/TaskContext";

function Stats() {
    const { tasks } = useTasks();
    const completed = tasks.filter(t => t.completed).length;
    const active = tasks.length - completed;
    const favorites = tasks.filter(t => t.favorite).length;

    return (
        <main className="container">
            <h1>Статистика</h1>
            <p className="page-subtitle">Общая картина по вашим задачам</p>
            <div className="stats">
                <div className="stat-card">
                    <h2>{tasks.length}</h2>
                    <p>Всего задач</p>
                </div>
                <div className="stat-card">
                    <h2>{active}</h2>
                    <p>Активные</p>
                </div>
                <div className="stat-card">
                    <h2>{completed}</h2>
                    <p>Выполненные</p>
                </div>
            </div>
            <div className="stats" style={{ marginTop: 18 }}>
                <div className="stat-card">
                    <h2>{favorites}</h2>
                    <p>В избранном</p>
                </div>
            </div>
        </main>
    )
}

export default Stats;