import { useState } from 'react';
import './TodoList.css';

const initialTodos = [
  {
    heading: 'Grocery Items',
    lists: ['Milk', 'Bread', 'Butter'],
  },
  {
    heading: 'Office Work',
    lists: ['Finish Report', 'Prepare Presentation', 'Schedule Meeting'],
  },
];

function TodoList() {
  const [headingInput, setHeadingInput] = useState('');
  const [listInputs, setListInputs] = useState({});
  const [todos, setTodos] = useState(initialTodos);

  const handleAddTodo = () => {
    const trimmedHeading = headingInput.trim();

    if (!trimmedHeading) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      { heading: trimmedHeading, lists: [] },
    ]);
    setHeadingInput('');
  };

  const handleDeleteTodo = (index) => {
    setTodos((prevTodos) => prevTodos.filter((_, todoIndex) => todoIndex !== index));
  };

  const handleListInputChange = (todoIndex, value) => {
    setListInputs((prevInputs) => ({
      ...prevInputs,
      [todoIndex]: value,
    }));
  };

  const handleAddList = (todoIndex) => {
    const trimmedList = (listInputs[todoIndex] || '').trim();

    if (!trimmedList) return;

    setTodos((prevTodos) =>
      prevTodos.map((todo, index) =>
        index === todoIndex ? { ...todo, lists: [...todo.lists, trimmedList] } : todo,
      ),
    );

    setListInputs((prevInputs) => ({
      ...prevInputs,
      [todoIndex]: '',
    }));
  };

  return (
    <div className="todo-app">
      <div className="todo-container">
        <h2 className="title">My Todo List</h2>

        <div className="input-container">
          <input
            type="text"
            className="heading-input"
            placeholder="Enter heading"
            value={headingInput}
            onChange={(e) => setHeadingInput(e.target.value)}
          />

          <button className="add-heading-button" onClick={handleAddTodo}>
            Add Heading
          </button>
        </div>
      </div>

      <div className="todo_main">
        {todos.map((todo, index) => (
          <div className="todo-card" key={`${todo.heading}-${index}`}>
            <div className="heading_todo">
              <h3>{todo.heading}</h3>

              <button className="delete-button-heading" onClick={() => handleDeleteTodo(index)}>
                Delete Heading
              </button>
            </div>

            <ul>
              {todo.lists.map((list, listIndex) => (
                <li key={`${list}-${listIndex}`}>
                  <p>{list}</p>
                </li>
              ))}
            </ul>

            <div className="todo_inside_list">
              <input
                type="text"
                className="list-input"
                placeholder="Add List"
                value={listInputs[index] || ''}
                onChange={(e) => handleListInputChange(index, e.target.value)}
              />

              <button className="add-list-button" onClick={() => handleAddList(index)}>
                Add List
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;
