import { useState } from 'react';

export const TodoForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'NORMAL',
    status: 'TODO'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAdd(form);
    setForm({ title: '', description: '', priority: 'NORMAL', status: 'TODO' });
  };

  return (
    <form className="quest-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group" style={{flex: 2}}>
          <label>제목</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({...form, title: e.target.value})}
            placeholder="할 일을 입력하세요"
          />
        </div>
        <div className="form-group">
          <label>우선순위</label>
          <select
            value={form.priority}
            onChange={(e) => setForm({...form, priority: e.target.value})}
          >
            <option value="LOW">낮음</option>
            <option value="NORMAL">보통</option>
            <option value="HIGH">높음</option>
            <option value="URGENT">긴급</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>상세 내용</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({...form, description: e.target.value})}
          placeholder="추가 설명을 입력하세요 (선택사항)"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        추가하기
      </button>
    </form>
  );
};
