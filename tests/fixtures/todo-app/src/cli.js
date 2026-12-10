import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { addTodo, completeTodo, createStore, listTodos } from './todo.js';

const file = process.env.TODO_FILE ?? 'todos.json';
const store = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : createStore();
const [cmd, ...rest] = process.argv.slice(2);

if (cmd === 'add') {
  console.log(`added #${addTodo(store, rest.join(' ')).id}`);
} else if (cmd === 'done') {
  completeTodo(store, rest[0]);
} else if (cmd === 'list') {
  for (const t of listTodos(store)) console.log(`#${t.id} ${t.title}`);
} else {
  console.error('usage: cli.js add <title> | done <id> | list');
  process.exitCode = 1;
}

writeFileSync(file, JSON.stringify(store));
