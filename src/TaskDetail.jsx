import {useParams, Link} from "react-router-dom";

function TaskDetail({ tasks }) {
    const {id} = useParams(); //Récupère l'ID dans l'URL
    const task = tasks.find((task) => task.id.toString() === parseInt(id));

    if (!task) {
        return <h2>Tâche introuvable (ID: {id})</h2>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Détail : {task.text}</h1>
            <p><strong>Statut :</strong> {task.status}</p>
            <p><strong>Description :</strong> {task.description}</p>
            <Link to="/">Retour à l'accueil</Link>
        </div>
    );
}

export default TaskDetail;