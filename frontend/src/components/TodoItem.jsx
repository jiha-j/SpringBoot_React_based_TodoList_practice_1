export const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const priorityLabel = {
    URGENT: '긴급',
    HIGH: '높음',
    NORMAL: '보통',
    LOW: '낮음'
  };

  const statusLabel = {
    TODO: '대기중',
    IN_PROGRESS: '진행중',
    COMPLETED: '완료'
  };

  const handleStatusChange = (newStatus) => {
    onUpdate(todo.id, { ...todo, status: newStatus });
  };

  return (
    <div className={`quest-item ${todo.status === 'COMPLETED' ? 'completed' : ''}`}>
      <div className="quest-header">
        <h3 className="quest-title">
          {todo.title}
        </h3>
        <div className="quest-badges">
          <span className={`badge ${todo.priority.toLowerCase()}`}>
            {priorityLabel[todo.priority]}
          </span>
          <span className={`badge ${todo.status.toLowerCase()}`}>
            {statusLabel[todo.status]}
          </span>
        </div>
      </div>

      {todo.description && (
        <p className="quest-desc">{todo.description}</p>
      )}

      <div className="quest-actions">
        {todo.status !== 'IN_PROGRESS' && (
          <button
            className="btn-small btn-progress"
            onClick={() => handleStatusChange('IN_PROGRESS')}
          >
            시작
          </button>
        )}
        {todo.status !== 'COMPLETED' && (
          <button
            className="btn-small btn-complete"
            onClick={() => handleStatusChange('COMPLETED')}
          >
            완료
          </button>
        )}
        <button
          className="btn-small btn-delete"
          onClick={() => onDelete(todo.id)}
        >
          삭제
        </button>
      </div>
    </div>
  );
};
