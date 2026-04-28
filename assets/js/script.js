document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("inputBox");
  const addBtn = document.getElementById("addButton");
  const todoBox = document.getElementById("todoListBox");

  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  const save = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  // 🔥 CREATE TODO
  const createTodo = (todoObj, addToTop = false) => {
    const div = document.createElement("div");
    div.classList.add("todo");

    const text = document.createElement("span");
    text.classList.add("todo-text");
    text.innerText = todoObj.text;

    if (todoObj.completed) text.classList.add("completed");

    // ✅ COMPLETE TOGGLE
    text.onclick = () => {
      todoObj.completed = !todoObj.completed;
      text.classList.toggle("completed");
      save();
    };

    // 🔥 INLINE EDIT (DOUBLE CLICK)
    text.ondblclick = () => {
      const inputEdit = document.createElement("input");
      inputEdit.type = "text";
      inputEdit.value = todoObj.text;
      inputEdit.classList.add("edit-input");

      div.replaceChild(inputEdit, text);
      inputEdit.focus();

      const saveEdit = () => {
        const newValue = inputEdit.value.trim();
        if (!newValue) return;

        const normalized = newValue.toLowerCase();

        // ❗ duplicate check
        const isDuplicate = todos.some(
          (t) => t.text.toLowerCase() === normalized && t !== todoObj
        );

        if (isDuplicate) {
          inputEdit.classList.add("error");
          setTimeout(() => inputEdit.classList.remove("error"), 1000);
          return;
        }

        todoObj.text = newValue;
        save();

        text.innerText = newValue;
        div.replaceChild(text, inputEdit);
      };

      // enter save
      inputEdit.addEventListener("keypress", (e) => {
        if (e.key === "Enter") saveEdit();
      });

      // blur save
      inputEdit.addEventListener("blur", saveEdit);
    };

    // ❌ DELETE
    const del = document.createElement("button");
    del.innerText = "✕";
    del.classList.add("deleteButton");

    del.onclick = () => {
      todos = todos.filter((t) => t !== todoObj);
      save();
      div.remove();
    };

    div.append(text, del);

    // 🔝 ADD TOP
    if (addToTop) {
      todoBox.prepend(div);
    } else {
      todoBox.appendChild(div);
    }
  };

  // 🔁 RENDER
  const render = () => {
    todoBox.innerHTML = "";
    todos.forEach(createTodo);
  };

  // ➕ ADD TODO
  const addTodo = () => {
    const value = input.value.trim();
    if (!value) return;

    const normalized = value.toLowerCase();

    const isDuplicate = todos.some(
      (todo) => todo.text.toLowerCase() === normalized
    );

    if (isDuplicate) {
      input.classList.add("error");
      setTimeout(() => input.classList.remove("error"), 1000);
      return;
    }

    const newTodo = {
      text: value,
      completed: false,
    };

    todos.unshift(newTodo); // 🔥 TOP ADD
    save();
    createTodo(newTodo, true);

    input.value = "";
  };

  addBtn.onclick = addTodo;

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTodo();
  });

  render();
});
