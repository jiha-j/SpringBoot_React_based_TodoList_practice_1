package com.fantasy.todo.repository;

import com.fantasy.todo.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    List<Todo> findByStatus(Todo.TodoStatus status);
    List<Todo> findByPriority(Todo.Priority priority);
    List<Todo> findAllByOrderByPriorityDescCreatedAtDesc();
}
