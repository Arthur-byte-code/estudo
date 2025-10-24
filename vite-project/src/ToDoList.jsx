import React, { useState } from 'react';
function ToDoList() {

    const [tasks, setTasks] = useState(["Eat bread", "Drink water", "Learn React"]);

    const [newTask, setNewTask] = useState('');

    function handleInputChange(event) {
        setNewTask(event.target.value); // pega o valor digitado no input

    }

    function addtask() {

        if(newTask.trim() !== '') { // verifica se o input não está vazio
        setTasks(t => [...t, newTask]); // adiciona a nova tarefa na array tasks
        setNewTask(''); // limpa o input após adicionar a tarefa
        }

    }

        function deleteTask(index) {

            const updatedTasks = tasks.filter((element, indexElement) => indexElement !== index);
            setTasks(updatedTasks);

    }

        function MoveTaskUp(index) {
  if (index > 0) {
    const updatedTasks = [...tasks];
    [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
    setTasks(updatedTasks);
  }

        function moveTaskDown(index) {

    }

return (<div className='to-do-list'>
    <h1>To-Do List</h1>

    <div>
        <input
        type="text"
        placeholder='enter a task'  
        value = {newTask} 
        onChange={handleInputChange}       />

        <button className="add-button"      
        onClick={addtask}   >
        
        ADD

        </button>
        
    </div>

    
    <ol>
        {tasks.map((task, index) => 
        <li key={index}>
            <span className="text">{task} </span>
            <button className="delete-button" onClick={() =>deleteTask(index)}> {/*o index é a posição do array a ser deletado*/}
                Delete
            </button>

            <button className="move-button" onClick={() =>MoveTaskUp(index)}> {/**/}
                UP
            </button>

            <button className="move-button" onClick={() =>MoveTaskDown(index)}> {/**/}
                Down
            </button>
        </li>
        
        )}
    </ol>

</div>);

// O .map() é usado para iterar sobre a array tasks e renderizar cada tarefa como um item de lista (<li>). Cada item de lista inclui o nome da tarefa e três botões: "Up", "Down" e "Delete". 
// Os botões "Up" e "Down" permitem mover a tarefa para cima ou para baixo na lista, respectivamente, 
// enquanto o botão "Delete" remove a tarefa da lista. As funções moveTaskUp, moveTaskDown e deleteTask são chamadas quando os respectivos botões são clicados, passando o índice da tarefa como argumento.
}}
export default ToDoList;