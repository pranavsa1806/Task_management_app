
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import './App.css';
import { useState } from 'react';

import AddTask from './components/AddTask';

function App() {

    const [activePage, setActivePage] = useState("Dashboard");
    const [showForm, setShowForm] = useState(false);
    const username = "Pranav";
    function handleAddTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask]);
}

    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: "Learn React",
            status: "In Progress",
            priority: "High"
        },
        {
            id: 2,
            title: "Build Task Manager",
            status: "Pending",
            priority: "Medium"
        },
        {
            id: 3,
            title: "Learn JavaScript",
            status: "Completed",
            priority: "Low"
        }
    ]);
const totalTasks = tasks.length;

const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
).length;

const completed = tasks.filter(
    (task) => task.status === "Completed"
).length;
    return (
        <div className="app-container">

            <Navbar />

            <div className="main-layout">

                <Sidebar
                    activePage={activePage}
                    setActivePage={setActivePage}
                />

                <main className="dashboard">
             {showForm && (
    <AddTask
        setShowForm={setShowForm}
        onAddTask={handleAddTask}
    />
)}
{showForm && <AddTask setShowForm={setShowForm} />}

                    {activePage === "Dashboard" && (
                        <>
                            <h1>Welcome, {username}</h1>
                            <p>Here's an overview of your tasks.</p>

                            <div className="summary-container">
                                <div className="summary-card">
                                    <h2>{totalTasks}</h2>
                                    <p>Total Tasks</p>
                                </div>

                                <div className="summary-card">
                                    <h2>{inProgress}</h2>
                                    <p>In Progress</p>
                                </div>

                                <div className="summary-card">
                                    <h2>{completed}</h2>
                                    <p>Completed</p>
                                </div>
                            </div>
                        </>
                    )}

                    {activePage === "My Tasks" && (
                        <div>
                            <h1>My Tasks</h1>

                            <div className="task-container">

                                {tasks.map((task) => (
                                    <div className="task-card" key={task.id}>
                                        <h3>{task.title}</h3>
                                        <p>Status: {task.status}</p>
                                        <p>Priority: {task.priority}</p>
                                    </div>
                                ))}

                            </div>
                        </div>
                    )}

                    {activePage === "Completed" && (
                        <h1>Completed Tasks</h1>
                    )}

                </main>

            </div>

        </div>
    );
}

export default App;
