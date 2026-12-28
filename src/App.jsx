
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import './App.css';
import { useState } from 'react';

function App() {

    const [activePage, setActivePage] = useState("Dashboard");
    const username = "Pranav";

    const totalTasks = 12;
    const inProgress = 8;
    const completed = 7;

    return (
        <div className="app-container">

            <Navbar />

            <div className="main-layout">

                <Sidebar
    activePage={activePage}
    setActivePage={setActivePage}
/>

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
    <h1>My Tasks</h1>
)}

{activePage === "Completed" && (
    <h1>Completed Tasks</h1>
)}

            </div>

        </div>
    );
}

export default App;
