//? Імпортуємо хук useState з React, щоб створити стан у компоненті
import { useState } from "react";

// import "./App.css";

// ?Це функціональний компонент Counter
function Counter() {

   // ?Створюємо змінну стану "count" і функцію "setCount" для її оновлення
  // ?useState(0) означає: початкове значення count = 0
  const [count, setCount] = useState(0);

    // ?Повертаємо JSX — це те, що бачить користувач у браузері
  return (
    <div>
      {/* ?Виводимо значення лічильника */}
      <p>Лічильник: {count} </p>
      {/* Кнопка. При кліку викликається функція, яка збільшує count */}

      <button onClick={()=>setCount(count+1)}>+1</button>
    </div>
  );
  
}
// ?Робимо компонент доступним для імпорту в інших файлах
export default Counter;

