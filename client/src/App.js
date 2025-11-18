import React from 'react';
import axios from 'axios'
import './App.css';

function Tasks(props) {
    
  const [tasks, setTasks] = React.useState([]);

  React.useEffect(() => {

    const getTasks = async () => {
      const data = await axios.get('http:localhost:8080/tasks');

      console.log({ data });
    }

    getTasks();

  });

  const toggleStatus = (completed = false) => {

  }

  return (
      <>
          {tasks.map((task) => <div key={task.id}>
              <h2>{task.title}</h2>
              <p>status: {task.completed ? 'completed' : 'not completed'}</p>
              <button onClick={() => toggleStatus(task.completed)}>Change Status</button>
          </div>)}
      </>
  )
}

function App() {
  return (
    <div className="App">
      <Tasks />
    </div>
  );
}

export default App;
