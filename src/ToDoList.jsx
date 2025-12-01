
import { useState } from "react"; // беремо useState з React, щоб мати стан

function TodoList() {
  // створюємо шматок стану: inputValue і функцію, яка його оновлює
  // початкове значення = "" (пустий рядок)
  const [inputValue, setInputValue] = useState("");

  // це звичайна функція, яку ми придумали
  // вона буде викликатися щоразу, коли юзер щось вводить в інпут
  const handleChange = (event) => {
    // беремо текст із інпута (event.target.value)
    const newValue = event.target.value;

    // зберігаємо цей текст у state
    setInputValue(newValue);
  };

  return (
    <div>
      <h2>Todo List</h2>

      {/* Інпут, який керується state */}
      <input
        type="text"
        placeholder="Нова задача..."
        value={inputValue}   // інпут завжди показує те, що в inputValue
        onChange={handleChange} // при кожній зміні викликаємо handleChange
      />

      {/* Просто показуємо, що там у state */}
      <p>Ти зараз ввела: {inputValue}</p>
    </div>
  );
}

export default TodoList;
