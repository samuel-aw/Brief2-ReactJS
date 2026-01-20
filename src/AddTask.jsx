import {useState} from "react";
import {useNavigate} from "react-router-dom";

function AddTask({addTask}) {
    const [text, setText] = useState("");
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (text.trim()) {
            addTask(text);
            navigate("/"); // Redirige vers l'accueil après l'ajout
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Ajouter une tâche</h1>
            <input value={text} onChange={(e) => setText(e.target.value)} />
            <button onClick={handleSubmit}>Valider</button>
        </div>
    );
}
 export default AddTask;