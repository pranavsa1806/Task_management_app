
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AddTask from './components/AddTask';
import './App.css';
import { useState } from 'react';
import EditTask from './components/EditTask';

function App() {

    const [activePage, setActivePage] = useState("Dashboard");
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const username = "Pranav";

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

    // Function to receive and add a new task
    function handleAddTask(newTask) {
        setTasks((prevTasks) => [...prevTasks, newTask]);
    }
    function handleDeleteTask(taskId) {
    setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== taskId)
    );
}
function handleUpdateTask(updatedTask) {
    setTasks((prevTasks) =>
        prevTasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
        )
    );

    setEditingTask(null);
}

    // Dashboard summary calculations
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

                    {/* Add Task Form */}
                    {showForm && (
                        <AddTask
                            setShowForm={setShowForm}
                            onAddTask={handleAddTask}
                        />
                    )}

                    {/* Dashboard */}
                    {activePage === "Dashboard" && (
                        <>
                            <h1>Welcome, {username}</h1>

                            <p>Here's an overview of your tasks.</p>

                            <button
                                onClick={() => setShowForm(true)}
                            >
                                + Add Task
                            </button>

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

                    {/* My Tasks */}
                    {activePage === "My Tasks" && (
                        <div>
                            <h1>My Tasks</h1>

                            <div className="task-container">

                                {tasks.map((task) => (
                                    <div
                                        className="task-card"
                                        key={task.id}
                                    >
                                        <h3>{task.title}</h3>
                                        <p>Status: {task.status}</p>
                                        <p>Priority: {task.priority}</p>
                                        <button onClick={() => setEditingTask(task)}>
    Edit
</button>
                                        <button onClick={() => handleDeleteTask(task.id)}>
    Delete
</button>
                                    </div>
                                ))}

                            </div>
                        </div>
                    )}

                    {/* Completed */}
                    {activePage === "Completed" && (
                        <h1>Completed Tasks</h1>
                    )}

                </main>

            </div>

        </div>
    );
}

export default App;
