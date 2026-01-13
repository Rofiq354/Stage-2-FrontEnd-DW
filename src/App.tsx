import { useState } from "react";
import "./App.css";
import { TodoForm } from "./components/TodoForm";
import { TodoItem } from "./components/TodoItem";

type Todo = {
  id: number;
  title: string;
};

const dataDummy: Todo[] = [
  {
    id: 1,
    title: "Belajar React",
  },
  {
    id: 2,
    title: "Belajar JavaScript",
  },
  {
    id: 3,
    title: "Belajar NodeJS",
  },
  {
    id: 4,
    title: "Belajar TypeScript",
  },
];

function App() {
  const [todos, setTodos] = useState<Todo[]>(dataDummy);
  const [newTodo, setNewTodo] = useState("");

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewTodo(event.target.value);
  };

  const addTodo = () => {
    if (newTodo === "") return;
    setTodos([...todos, { id: todos.length + 1, title: newTodo }]);
    setNewTodo("");
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <>
      <div className="todo-app">
        <h1 className="todo-title">Todo List</h1>

        <TodoForm
          btnText="Add"
          handleInputChange={handleInput}
          handleSubmitBtn={addTodo}
        />

        <ul className="todo-list">
          {todos.map((todo) => (
            <div key={todo.id}>
              <TodoItem
                dataName={todo.title}
                eventDelete={() => deleteTodo(todo.id)}
              />
            </div>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
