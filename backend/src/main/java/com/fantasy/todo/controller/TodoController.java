package com.fantasy.todo.controller;

import com.fantasy.todo.model.Todo;
import com.fantasy.todo.service.TodoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class TodoController {
    private final TodoService service;

    @GetMapping
    public List<Todo> getAll() {
        return service.getAll();
    }

    @GetMapping("/status/{status}")
    public List<Todo> getByStatus(@PathVariable Todo.TodoStatus status) {
        return service.getByStatus(status);
    }

    @PostMapping
    public Todo create(@RequestBody Todo todo) {
        return service.create(todo);
    }

    @PutMapping("/{id}")
    public Todo update(@PathVariable Long id, @RequestBody Todo todo) {
        return service.update(id, todo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
