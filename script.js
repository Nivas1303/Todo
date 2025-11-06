let todos = [];
 
function renderTodos(filteredTodos = todos) {
  const list = document.getElementById("todoList");
  list.innerHTML = "";
 
  filteredTodos.forEach(todo => {
    const item = document.createElement("div");
    item.className = "todo-item";
 
    const label = document.createElement("span");
    label.textContent = todo.label;
    label.style.textDecoration = todo.isCompleted ? "line-through" : "none";
 
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.onchange = () => onChangeStatusTodo(todo.id);
 
    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.onclick = () => onDeleteTodo(todo.id);
 
    item.append(label, checkbox, delBtn);
    list.appendChild(item);
  });
}
 
function onAddTodo() {
  const input = document.getElementById("newTodoInput");
  const label = input.value.trim();
  if (!label) return;
 
  const newTodo = {
    id: Date.now(),
    label,
    isCompleted: false
  };
 
  todos.push(newTodo);
  input.value = "";
  renderTodos();
}
 
function onDeleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos();
}
 
function onChangeStatusTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
  );
  renderTodos();
}
 
function onSearchTodo() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = todos.filter(todo =>
    todo.label.toLowerCase().includes(query)
  );
  renderTodos(filtered);
}
