import Counter from './exercises/Counter';
import TodoList from './exercises/TodoList';
import ValidatedForm from './exercises/ValidatedForm';
import './App.css';

function App() {
  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Day 1 — React Foundations</h1>
      <hr />
      <Counter />
      <hr />
      <TodoList />
      <hr />
      <ValidatedForm />
    </div>
  );
}

export default App;
