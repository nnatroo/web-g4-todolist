const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

const saveToLocalStorage = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
}

const renderTodos = () => {
    todoList.innerHTML = '';
    todos.forEach((todo) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
        <p class="todo-text">${todo.text}</p>
        <div class="actions">
            <button class="btn-check" onclick=toggleComplete(${todo.id})>done</button>
            <button class="btn-delete" onclick=deleteTodo(${todo.id})>delete</button>
        </div>
        `
        todoList.appendChild(li);
    })
}

window.toggleComplete = function (id) {
    todos = todos.map((todo) => {
        if (todo.id === id) {
            return {...todo, completed: !todo.completed};
        }
        return todo
    })
    saveToLocalStorage();
    renderTodos();
}

window.deleteTodo = function (id) {
    todos = todos.filter((todo) => todo.id !== id);
    saveToLocalStorage();
    renderTodos();
    console.log(todos);
}

todoForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputValue = todoInput.value.trim();
        const newTodo = {
            id: Date.now(),
            text: inputValue,
            completed: false
        }
        todos.push(newTodo);
        saveToLocalStorage();
        renderTodos();
        todoInput.value = '';
    }
)

renderTodos();