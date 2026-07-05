import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useMemo, useState, useRef, useEffect } from 'react';
import Todo from './Todo';

function App() {
  const [todo, setTodo] = useState(() => {
    const todoStrFromStorage = window.localStorage.getItem('todo');
    return todoStrFromStorage ? JSON.parse(todoStrFromStorage) : [];
  });
  console.log(todo);
  const inputRef = useRef(null);

  useEffect(() => {
    const todoString = JSON.stringify(todo); // 할 일 배열-> json 문자열
    window.localStorage.setItem('todo', todoString);
  }, [todo]);

  const nextId = useMemo(() => {
    const maxId = todo.reduce((acc, current) => Math.max(acc, current.id), 0);
    return maxId + 1;
  }, [todo]);

  const addTodo = (_title) => {
    setTodo((prev) => [...prev, { id: nextId, title: _title, checked: false }]);
  };

  const checkUpdate = (_id, _value) => {
    /**
     * _id와 일치하는 todo 배열에서 원소를 변수명 target에 할당
     * todo도 업데이트
     */
    setTodo((prev) =>
      prev.map((p) =>
        p.id === _id
          ? {
              ...p,
              checked: _value,
            }
          : p,
      ),
    );
  };

  const deleteTodo = (_id) => {
    setTodo((prev) => prev.filter((p) => p.id !== _id));
  };

  const updateTodo = (_id, _title) => {
    setTodo((prev) =>
      prev.map((p) =>
        p.id === _id
          ? {
              ...p,
              title: _title,
            }
          : p,
      ),
    );
  };

  return (
    <>
      <div className="container">
        <h1>My todo App</h1>
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            addTodo(e.target.todo.value);
            inputRef.current.value = '';
            // e.target.reset();
          }}
        >
          <Form.Group className="mb-3" controlId="todoInput">
            <Form.Label>할 일 입력</Form.Label>
            <Form.Control ref={inputRef} type="text" name="todo" placeholder="할 일을 입력하세요" />
          </Form.Group>
          <Button type="submit" variant="primary">
            입력
          </Button>
        </Form>
        <hr />
        {todo.map((item, idx) => (
          <Todo key={idx} data={item} checkUpdate={checkUpdate} deleteTodo={deleteTodo} updateTodo={updateTodo} />
        ))}
      </div>
    </>
  );
}

export default App;
