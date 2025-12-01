import { useState } from "react";

function InputMirror() {
  // Створюємо стан для інпута
  const [value, setValue] = useState("");

  // Обробник зміни інпута
  const handleChange = (event) => {
    setValue(event.target.value); // беремо текст з інпута
  };

  // Очищення інпута
  const handleClear = () => {
    setValue(""); // ставимо порожній рядок
  };

  return (
    <div>
      {/* Інпут, керований станом */}
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Введи щось..."
      />

      {/* Кнопка для очищення */}
      <button onClick={handleClear}>Очистити</button>

      {/* Умовний рендеринг: */}
      {/* якщо value порожнє → показуємо інший текст */}
      <p>
        {value === ""
          ? "Ти ще нічого не ввела"
          : `Ти ввела: ${value}`}
      </p>
    </div>
  );
}

export default InputMirror;
