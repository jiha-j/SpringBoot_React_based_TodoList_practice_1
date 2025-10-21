import { TodoItem } from './TodoItem';

export const TodoList = ({ todos, loading, onUpdate, onDelete }) => {
  if (loading) {
    return <div className="loading">불러오는 중...</div>;
  }

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>등록된 할 일이 없습니다</p>
        <p>새로운 할 일을 추가해보세요</p>
      </div>
    );
  }

  return (
    <div className="quest-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
