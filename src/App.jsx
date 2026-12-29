

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { useState, useEffect } from 'react';

import './App.css';
import TaskForm from './components/TaskForm';

function App() {

    const [activePage, setActivePage] = useState("Dashboard");
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [filterStatus, setFilterStatus] = useState("All");

    const username = "Pranav";

const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        return JSON.parse(savedTasks);
    }

    return [
        { id: 1, title: "Learn React", status: "In Progress", priority: "High" },
        { id: 2, title: "Build Task Manager", status: "Pending", priority: "Medium" },
        { id: 3, title: "Learn JavaScript", status: "Completed", priority: "Low" }
    ];
});

useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

    
    function handleSaveTask(taskData) {
    setTasks((prevTasks) => {
        const taskExists = prevTasks.some(
            (task) => task.id === taskData.id
        );

        if (taskExists) {
            return prevTasks.map((task) =>
                task.id === taskData.id ? taskData : task
            );
        }

        return [...prevTasks, taskData];
    });

    

    setShowForm(false);
    setEditingTask(null);
}
function handleDeleteTask(taskId) {
    setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== taskId)
    );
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

                  
                    {(showForm || editingTask) && (
    <TaskForm
        task={editingTask}
        onSaveTask={handleSaveTask}
        setShowForm={setShowForm}
        setEditingTask={setEditingTask}
    />
)}

                    {/* Dashboard */}
                    {activePage === "Dashboard" && (
                        <>
                            <h1>Welcome, {username}</h1>

                            <p>Here's an overview of your tasks.</p>

                           <button onClick={() => {
    setEditingTask(null);
    setShowForm(true);
}}>
    Add Task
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
                            <div className="filter-buttons">

    <button onClick={() => setFilterStatus("All")}>
        All
    </button>

    <button onClick={() => setFilterStatus("Pending")}>
        Pending
    </button>

    <button onClick={() => setFilterStatus("In Progress")}>
        In Progress
    </button>

    <button onClick={() => setFilterStatus("Completed")}>
        Completed
    </button>

</div>

                            <div className="task-container">

    {tasks.filter((task) =>
        filterStatus === "All" || task.status === filterStatus
    ).length === 0 ? (

        <p>No tasks found.</p>

    ) : (

        tasks
            .filter((task) =>
                filterStatus === "All" || task.status === filterStatus
            )
            .map((task) => (
                <div className="task-card" key={task.id}>
                    <h3>{task.title}</h3>
                    <p>Status: {task.status}</p>
                    <p>Priority: {task.priority}</p>

                    <button onClick={() => {
    setEditingTask(task);
    setShowForm(true);
}}>
    Edit
</button>

                    <button onClick={() => handleDeleteTask(task.id)}>
                        Delete
                    </button>
                </div>
            ))

    )}

</div>
                        </div>
                    )}

                    {/* Completed */}
                   {/* Completed */}
{activePage === "Completed" && (
    <div>
        <h1>Completed Tasks</h1>

        <div className="task-container">

            {tasks
                .filter((task) => task.status === "Completed")
                .map((task) => (
                    <div className="task-card" key={task.id}>
                        <h3>{task.title}</h3>
                        <p>Status: {task.status}</p>
                        <p>Priority: {task.priority}</p>
                    </div>
                ))}

        </div>
    </div>
)}

                </main>

            </div>

        </div>
    );
}

export default App;