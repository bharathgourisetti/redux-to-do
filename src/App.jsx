import { useDispatch, useSelector } from 'react-redux';
import './App.css'
import { AddTodoAction, EditTodoAction, RemoveTodoAction } from './actions/TodoActions';
import { useState, useRef } from 'react';

function App() {

  const [enteredTodoVal, setTodo] = useState();
  const [isEditing, setIsEditing] = useState(false);
  const selectedTodoItem = useRef();
  const dispatch = useDispatch();
  const Todo_State = useSelector((state) => { debugger; return state.Todo_State });
  const { todosdatalist } = Todo_State;

  const handleSubmit = (e) => {
    e.preventDefault();
    debugger;
    if (isEditing) {
      selectedTodoItem.current.todo = enteredTodoVal;
      dispatch(EditTodoAction(selectedTodoItem.current));
    } else {
      dispatch(AddTodoAction(enteredTodoVal));
    }
    setIsEditing(false);
    setTodo("");
    selectedTodoItem.current = {};
  };

  const deletClick = (selectedTodo) => {
    debugger;
    dispatch(RemoveTodoAction(selectedTodo));
  }

  const editClick = (selectedTodo) => {
    debugger;
    // dispatch(EditTodoAction(selectedTodo));
    debugger;
    setIsEditing(true);
    setTodo(selectedTodo.todo);
    selectedTodoItem.current = selectedTodo;
  }

  // const todoSelectionClick = (selectedTodo) => {
  //   // e.preventDefault();
  //   debugger;
  //   setIsEditing(!isEditing);
  //   setTodo(selectedTodo.todo);
  // }


  return (
    <>
      <div className="App">
        <header className="App-header">
          <h2>Todo List App in Redux</h2>
          <form onSubmit={handleSubmit}>
            <input className="todoinput"
              placeholder="Enter Todo"
              type="text"
              value={enteredTodoVal || ""}
              onChange={(e) => setTodo(e.target.value)} />
            <button className="todobtn" type="submit">
              {isEditing ? "Update" : "Add"}
            </button>
          </form>
          <ul className='alltodos'>
            {
              todosdatalist && todosdatalist.map((eachTodo) => {
                return (
                  <li key={eachTodo.id} className='singletodo' >
                    <span className="todotext">{eachTodo.todo}</span>
                    <button className='tododelete' onClick={() => editClick(eachTodo)}>Edit</button>
                    <button className='tododelete' onClick={() => deletClick(eachTodo)}>Delete</button>
                  </li>
                );
              })
            }
          </ul>
        </header>
      </div>
    </>
  )
}

export default App
