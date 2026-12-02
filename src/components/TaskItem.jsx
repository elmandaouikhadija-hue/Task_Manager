function TaskItem({ task, onComplete, onDelete }) {

    return (
        <div className="task-item">

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
                État :
                {task.completed ? " Terminée" : " En cours"}
            </p>

            <button
                onClick={() => onComplete(task.id)}
                disabled={task.completed}
            >
                Terminer
            </button>

            <button onClick={() => onDelete(task.id)}>
                Supprimer
            </button>

        </div>
    );
}

export default TaskItem;