import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import {useState} from "react";
import Home from "./Home.jsx";
import TaskDetail from "./TaskDetail.jsx";
import AddTask from "./AddTask.jsx";
import NotFound from "./NotFound.jsx";


function App() {
  const [tasks, setTasks] = useState([]);

  //On passe ces fonctions en "props" aux composants
  const addTask = (text) => {
    const newTasks = {
      id: Date.now(), text, status: "En cours", description: "Aucune description"
    };
    setTasks([...tasks, newTasks]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return(
      <Router>
        <nav style={{padding: "10px", borderBottom: "1px solid black"}}>
          <Link to="/">Acceuil</Link> | <Link to="/add">Ajouter une tâche</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home tasks={tasks} deleteTask={deleteTask}/>} />
            <Route path="/add" element={<AddTask addTask={addTask}/>}/>
          <Route path="/task/:id" element={<TaskDetail tasks={tasks}/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </Router>
  )
}

export default App
