import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addTodo, completeTodo, createStore, listTodos } from '../src/todo.js';

test('completed todos are hidden from the default list', () => {
  const store = createStore();
  addTodo(store, 'milk');
  const bread = addTodo(store, 'bread');
  completeTodo(store, bread.id);
  assert.deepEqual(listTodos(store).map((t) => t.title), ['milk']);
});

test('all: true lists completed todos too', () => {
  const store = createStore();
  completeTodo(store, addTodo(store, 'milk').id);
  assert.equal(listTodos(store, { all: true }).length, 1);
});
