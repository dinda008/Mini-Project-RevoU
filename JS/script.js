const todoInput = document.getElementById('todo-input');
const todoDate = document.getElementById('todo-date');
const addBtn = document.getElementById('add-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');
const tableBody = document.querySelector('#todo-table tbody');

let todos = [];

addBtn.addEventListener('click', () => {
    const todoText = todoInput.value.trim();
    const dateValue = todoDate.value;

    if (!todoText || !dateValue) {
        alert("Please enter a task and select a date.");
        return;
    }

    todos.push({ task: todoText, date: dateValue, status: "Pending" });
    renderTable();
    todoInput.value = "";
    todoDate.value = "";
});

deleteAllBtn.addEventListener('click', () => {
    if (confirm("Delete all tasks?")) {
        todos = [];
        renderTable();
    }
});

function renderTable() {
    tableBody.innerHTML = "";
    if (todos.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
        return;
    }
    todos.forEach((todo, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td>${todo.status}</td>
            <td>
                <button onclick="markDone(${index})" style="background:#a3be8c;color:white;border:none;padding:5px;border-radius:5px;">Done</button>
                <button onclick="deleteItem(${index})" style="background:#bf616a;color:white;border:none;padding:5px;border-radius:5px;">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function markDone(index) {
    todos[index].status = "Completed";
    renderTable();
}

function deleteItem(index) {
    todos.splice(index, 1);
    renderTable();
}
