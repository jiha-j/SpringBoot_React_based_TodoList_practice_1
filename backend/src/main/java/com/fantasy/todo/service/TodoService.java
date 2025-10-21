package com.fantasy.todo.service;

import com.fantasy.todo.model.Todo;
import com.fantasy.todo.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TodoService {
    private final TodoRepository repository;

    public List<Todo> getAll() {
        return repository.findAllByOrderByPriorityDescCreatedAtDesc();
    }

    public List<Todo> getByStatus(Todo.TodoStatus status) {
        return repository.findByStatus(status);
    }

    public Todo create(Todo todo) {
        return repository.save(todo);
    }

    public Todo update(Long id, Todo todoDetails) {
        Todo todo = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Todo not found: " + id));

        todo.setTitle(todoDetails.getTitle());
        todo.setDescription(todoDetails.getDescription());
        todo.setStatus(todoDetails.getStatus());
        todo.setPriority(todoDetails.getPriority());

        if (todoDetails.getStatus() == Todo.TodoStatus.COMPLETED && todo.getCompletedAt() == null) {
            todo.setCompletedAt(LocalDateTime.now());
        }

        return repository.save(todo);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
