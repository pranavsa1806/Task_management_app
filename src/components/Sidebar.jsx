
function Sidebar({ activePage, setActivePage }) {

    return (
        <aside>
            <h3>Menu</h3>

            <ul>
                <li onClick={() => setActivePage("Dashboard")}>
                    Dashboard
                </li>

                <li onClick={() => setActivePage("My Tasks")}>
                    My Tasks
                </li>

                <li onClick={() => setActivePage("Completed")}>
                    Completed
                </li>
            </ul>
        </aside>
    );
}

export default Sidebar;
