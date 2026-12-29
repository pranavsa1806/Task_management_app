
import { useState } from 'react';

function TaskForm({ task, onSaveTask, setShowForm, setEditingTask }) {

    const [title, setTitle] = useState(task ? task.title : "");
    const [priority, setPriority] = useState(task ? task.priority : "Medium");
    const [status, setStatus] = useState(task ? task.status : "Pending");

    function handleSubmit(event) {
        event.preventDefault();

        const taskData = {
            id: task ? task.id : Date.now(),
            title,
            priority,
            status
        };

        onSaveTask(taskData);

        setShowForm(false);
        setEditingTask(null);
    }

    function handleClose() {
        setShowForm(false);
        setEditingTask(null);
    }

    return (
        <div className="add-task-form">
            <h2>{task ? "Edit Task" : "Add New Task"}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Task Title</label>
                    <input
                        type="text"
                        placeholder="Enter task title"
                        value={title}
                        required
                        onChange={(event) => setTitle(event.target.value)}
                    />
                </div>

                <div>
                    <label>Priority</label>
                    <select
                        value={priority}
                        onChange={(event) => setPriority(event.target.value)}
                    >
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                </div>

                <div>
                    <label>Status</label>
                    <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                    >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                </div>

                <button type="submit">
                    {task ? "Save Changes" : "Add Task"}
                </button>

                <button type="button" onClick={handleClose}>
                    {task ? "Cancel" : "Close"}
                </button>
            </form>
        </div>
    );
}

export default TaskForm;
