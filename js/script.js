// ^ HTML Elements
var taskInput = document.querySelector('#taskInput');
var addBtn = document.querySelector('#addBtn');
var updateBtn = document.querySelector('#updateBtn');
var todosContainer = document.querySelector('#todos');
var toast = document.querySelector('#toast');

// ^ Variables
var todos = JSON.parse(localStorage.getItem('todos')) || [];
var indexToUpdate;

// ^ Initial Logic
displayTodos();

// ^ Functions
function addTodo() {
  todos.push(taskInput.value);
  localStorage.setItem('todos', JSON.stringify(todos));
  displayTodos();
  clearInput();
  console.log(todos);
  toastAdd();
}

function displayTodos() {
  var newTodos = '';
  for (var i = 0; i < todos.length; i++) {
    newTodos += `<div class="row bg-dark rounded-2 text-white h3 py-3">
          <div class="col-3">
            <div class="inner">${i + 1}</div>
          </div>
          <div class="col-6">
            <div class="inner">${todos[i]}</div>
          </div>
          <div class="col-3">
            <div class="inner">
              <i
                class="fa-regular fa-pen-to-square pointer p-1 text-warning"
                onclick='setupToUpdate(${i})'
              ></i>
              <i class="fa-regular fa-trash-can pointer p-1 text-danger" onclick='deleteTodo(${i})'></i>
            </div>
          </div>
        </div>`;
  }
  todosContainer.innerHTML = newTodos;
}

function clearInput() {
  taskInput.value = '';
}

function deleteTodo(index) {
  todos.splice(index, 1);
  displayTodos();
  console.log(todos);
  localStorage.setItem('todos', JSON.stringify(todos));
}

function setupToUpdate(index) {
  indexToUpdate = index;
  taskInput.value = todos[index];
  updateBtn.classList.remove('d-none');
}

function updateTodo() {
  todos.splice(indexToUpdate, 1, taskInput.value);
  console.log(todos);
  displayTodos();
  clearInput();
  updateBtn.classList.add('d-none');
  localStorage.setItem('todos', JSON.stringify(todos));
}

function searchTodo() {
  var newTodos = '';

  for (var i = 0; i < todos.length; i++) {
    if (
      todos[i].toLocaleLowerCase().includes(taskInput.value.toLocaleLowerCase())
    ) {
      newTodos += `<div class="row bg-dark rounded-2 text-white h3 py-3">
      <div class="col-3">
        <div class="inner">${i + 1}</div>
      </div>
      <div class="col-6">
        <div class="inner">${todos[i]}</div>
      </div>
      <div class="col-3">
        <div class="inner">
          <i
            class="fa-regular fa-pen-to-square pointer p-1 text-warning"
            onclick='setupToUpdate(${i})'
          ></i>
          <i class="fa-regular fa-trash-can pointer p-1 text-danger" onclick='deleteTodo(${i})'></i>
        </div>
      </div>
    </div>`;
    }
  }

  todosContainer.innerHTML = newTodos;
}

function toastAdd() {
  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, 3000);
}
