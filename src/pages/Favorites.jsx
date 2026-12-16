import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";

function Favorites() {
    const { tasks } = useTasks();
    const favorites = tasks.filter(t => t.favorite && !t.hidden);

    return (
        <main className="container">
            <h1>★ Избранное</h1>
            <p className="page-subtitle">Задачи, отмеченные звёздочкой</p>
            <TaskList tasks={favorites} emptyText="В избранном пока пусто — нажмите ☆ у любой задачи" />
        </main>
    )
}

export default Favorites;