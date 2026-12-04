cd ~/discovery_piscine/cell03
mkdir ex03
cd ex03

cat << 'EOF' > todo.css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    min-height: 100vh;
    background-color: #f1f5f9;
    display: flex;
    justify-content: center;
    padding: 48px 20px;
}

.todo-app {
    width: 100%;
    max-width: 480px;
    background-color: #ffffff;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.1);
}

.todo-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
}

.todo-header h1 {
    font-size: 1.4rem;
    color: #0f172a;
}

#new-btn {
    padding: 10px 18px;
    font-size: 0.95rem;
    font-weight: 600;
    color: #ffffff;
    background-color: #0f172a;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}

#new-btn:hover {
    background-color: #334155;
}

#ft_list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.todo-item {
    padding: 12px 14px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    color: #1e293b;
    cursor: pointer;
    word-break: break-word;
}

.todo-item:hover {
    background-color: #fee2e2;
    border-color: #fca5a5;
}
EOF

cat << 'EOF' > todo.js
const listContainer = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");
const COOKIE_NAME = "ft_todo_list";

function saveTodosToCookie() {
    const items = Array.from(listContainer.children).map((el) => el.textContent);
    const encoded = encodeURIComponent(JSON.stringify(items));
    document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000`;
}

function loadTodosFromCookie() {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    const target = cookies.find((row) => row.startsWith(`${COOKIE_NAME}=`));
    if (!target) {
        return [];
    }
    try {
        const value = decodeURIComponent(target.split("=").slice(1).join("="));
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function createTodoElement(text) {
    const item = document.createElement("div");
    item.className = "todo-item";
    item.textContent = text;

    item.addEventListener("click", () => {
        const shouldDelete = confirm("Do you want to remove this TO DO item?");
        if (shouldDelete) {
            item.remove();
            saveTodosToCookie();
        }
    });

    return item;
}

function addTodoToTop(text) {
    const trimmed = text.trim();
    if (!trimmed) {
        return;
    }
    const element = createTodoElement(trimmed);
    listContainer.prepend(element);
    saveTodosToCookie();
}

newBtn.addEventListener("click", () => {
    const input = prompt("Enter a new TO DO:");
    if (input !== null && input.trim() !== "") {
        addTodoToTop(input);
    }
});

window.addEventListener("DOMContentLoaded", () => {
    const savedTodos = loadTodosFromCookie();
    savedTodos.reverse().forEach((text) => {
        const element = createTodoElement(text);
        listContainer.prepend(element);
    });
});
EOF

cat << 'EOF' > index.html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>To do or not to do</title>
    <link rel="stylesheet" href="todo.css">
</head>
<body>
    <main class="todo-app">
        <div class="todo-header">
            <h1>TO DO List</h1>
            <button id="new-btn" type="button">New</button>
        </div>
        <div id="ft_list"></div>
    </main>
    <script src="todo.js"></script>
</body>
</html>
EOF
