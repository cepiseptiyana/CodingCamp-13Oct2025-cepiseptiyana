const textInput = document.getElementById("text");
const dateInput = document.getElementById("date");
const listTodos = document.getElementById("listTodos");

let newTodos = [];

// ADD TODO
function addTodo() {
  const input_text = textInput.value;
  const input_date = dateInput.value;

  const objTodos = {
    id: Date.now(),
    task: input_text,
    date: input_date,
  };

  // PUSH
  newTodos.push(objTodos);
  listTodos.innerHTML = ""; // kosongkan dulu

  newTodos.forEach((todo, index) => {
    listTodos.innerHTML += `
      <tr>
        <td>${todo.task}</td>
        <td>${todo.date}</td>
        <td>-</td>
        <td><button type="button" class="btn btn-danger deleteTodo" onclick="deleteTodo(${todo.id})">delete</button></td>
      </tr>
    `;
  });
}

// DELETE ALL TODO
function deleteAllTodo() {
  if (confirm("Are you sure you want to delete all todos?")) {
    newTodos = [];
    listTodos.innerHTML = `
          <tr id="empty">
            <td colspan="4" class="text-center">Empty</td>
          </tr>`;
  }
}

// DELETE TODO
function deleteTodo(id) {
  const filterTodos = newTodos.filter((todo) => {
    return todo.id !== id;
  });

  newTodos = filterTodos;
  listTodos.innerHTML = ""; // kosongkan dulu

  newTodos.forEach((todo, index) => {
    listTodos.innerHTML += `
      <tr>
        <td>${todo.task}</td>
        <td>${todo.date}</td>
        <td>-</td>
        <td><button type="button" class="btn btn-danger deleteTodo" onclick="deleteTodo(${todo.id})">delete</button></td>
      </tr>
    `;
  });
}
