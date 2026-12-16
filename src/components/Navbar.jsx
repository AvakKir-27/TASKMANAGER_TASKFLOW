import { NavLink } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function Navbar() {
    const { tasks } = useTasks();
    const favCount = tasks.filter(t => t.favorite && !t.hidden).length;
    const hiddenCount = tasks.filter(t => t.hidden).length;

    return (
        <nav className="navbar">
            <h2 className="logo">TaskFlow</h2>
            <div className="nav-links">
                <NavLink to="/" end>Главная</NavLink>
                <NavLink to="/favorites">
                    Избранное {favCount > 0 && <span className="badge-count">{favCount}</span>}
                </NavLink>
                <NavLink to="/hidden">
                    Скрытые {hiddenCount > 0 && <span className="badge-count">{hiddenCount}</span>}
                </NavLink>
                <NavLink to="/stats">Статистика</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;