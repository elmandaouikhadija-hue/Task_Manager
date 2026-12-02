import TaskItem from "./TaskItem";

function TaskList({ tasks, onComplete, onDelete }) {

    return (
        <div id="tasks">

            <h2>Liste des tâches</h2>

            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onComplete={onComplete}
                    onDelete={onDelete}
                />
            ))}

        </div>
    );
}

export default TaskList;