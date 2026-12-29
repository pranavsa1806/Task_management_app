import { useState } from 'react';

function EditTask({ task, onUpdateTask, setEditingTask }) {

    const [title, setTitle] = useState(task.title);
    const [priority, setPriority] = useState(task.priority);
    const [status, setStatus] = useState(task.status);
    function handleSubmit(event) {
    event.preventDefault();

    const updatedTask = {
        id: task.id,
        title,
        priority,
        status
    };

    onUpdateTask(updatedTask);
}

    return (
        <div className="add-task-form">
            <h2>Edit Task</h2>

            <form onSubmit={handleSubmit}>

                <button type="submit">Save Changes</button>

<button
    type="button"
    onClick={() => setEditingTask(null)}
>
    Cancel
</button>
                <div>
                    <label>Task Title</label>
                    <input
                        type="text"
                        value={title}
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
            </form>
        </div>
    );
}

export default EditTask;