function AddTask({ setShowForm }) {
        return (
            
        <div className="add-task-form">
            <h2>Add New Task</h2>

            <form>
                <div>
                    <label>Task Title</label>
                    <input
                        type="text"
                        placeholder="Enter task title"
                    />
                </div>

                <div>
                    <label>Priority</label>
                    <select>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                </div>

                <div>
                    <label>Status</label>
                    <select>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                </div>

                <button type="submit">Add Task</button>
                <button onClick={() => setShowForm(false)}>
    Close
</button>
            </form>
        </div>
    );
}

export default AddTask;