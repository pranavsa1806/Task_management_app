import { useState } from 'react';

function AddTask({ setShowForm, onAddTask }) {

    const [title, setTitle] = useState("");
const [priority, setPriority] = useState("Medium");
const [status, setStatus] = useState("Pending");

function handleSubmit(event) {
    event.preventDefault();

    const newTask = {
        id: Date.now(),
        title,
        priority,
        status
    };

    onAddTask(newTask);
    setShowForm(false);
}
        return (
            
        <div className="add-task-form">
            <h2>Add New Task</h2>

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

                <button type="submit">Add Task</button>
                <button
    type="button"
    onClick={() => setShowForm(false)}
>
    Close
</button>
            </form>
        </div>
    );
}

export default AddTask;