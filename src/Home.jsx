import {Link} from "react-router-dom";

function Home({tasks, deleteTask}) {
    return (
        <div style={{padding: "20px"}}>
            <h1>Liste des tâches</h1>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id} style={{marginBottom: "10px"}}>
                        <Link to={`/task/${task.id}`}>{task.text}</Link>
                        <button onClick={() =>
                        deleteTask(task.id)} style={{marginLeft: "10px", color:"red"}}>
                            Supprimer
                        </button>
                    </li>
                ))}
            </ul>
            {tasks.length === 0 && <p>Aucune tâche pour le moment</p>}
        </div>
    );
}

export default Home;