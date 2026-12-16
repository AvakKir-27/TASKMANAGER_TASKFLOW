import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";

function Hidden() {
    const { tasks } = useTasks();
    const hidden = tasks.filter(t => t.hidden);

    return (
        <main className="container">
            <h1>Скрытые задачи</h1>
            <p className="page-subtitle">Нажмите 👁, чтобы вернуть задачу в общий список</p>
            <TaskList tasks={hidden} emptyText="Скрытых задач нет" />
        </main>
    )
}

export default Hidden;