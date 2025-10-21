import { useTodos } from './hooks/useTodos';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import './styles/fantasy.css';

function App() {
  const { todos, loading, filter, setFilter, addTodo, updateTodo, deleteTodo } = useTodos();

  const filters = [
    { value: 'ALL', label: '전체 보기' },
    { value: 'TODO', label: '대기중' },
    { value: 'IN_PROGRESS', label: '진행중' },
    { value: 'COMPLETED', label: '완료' }
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>🌿 오늘의 할 일</h1>
        <p>따뜻한 하루를 시작해보세요</p>
      </header>

      <div className="quest-board">
        <div className="filters">
          {filters.map(f => (
            <button
              key={f.value}
              className={`filter-btn ${filter === f.value ? 'active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <TodoForm onAdd={addTodo} />
        <TodoList
          todos={todos}
          loading={loading}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
