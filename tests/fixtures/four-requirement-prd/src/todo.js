export function createStore() {
  return { todos: [], nextId: 1 };
}

export function addTodo(store, title) {
  const todo = { id: store.nextId++, title, done: false };
  store.todos.push(todo);
  return todo;
}

export function completeTodo(store, id) {
  const todo = store.todos.find((t) => t.id === id);
  if (todo) todo.done = true;
  return todo;
}

export function listTodos(store, { all = false } = {}) {
  return all ? store.todos : store.todos.filter((t) => !t.done);
}
