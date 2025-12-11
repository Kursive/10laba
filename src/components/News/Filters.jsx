import React, { useState } from "react";

export default function Filters({ category: initialCategory, setCategory, onSearch, onRefresh }) {
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "");

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategory(value);
    setCategory(value); // сразу обновляем категорию в App.jsx
  };

  const handleSearchClick = () => {
    onSearch(searchInput); // передаем значение в App.jsx
  };

  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  return (
    <div className="filters">
      <select value={selectedCategory} onChange={handleCategoryChange}>
        <option value="">Все</option>
        <option value="sports">Спорт</option>
        <option value="tech">Технологии</option>
        <option value="business">Бизнес</option>
      </select>

      <input
        type="text"
        placeholder="Поиск..."
        value={searchInput}
        onChange={handleInputChange}
      />
      <button onClick={handleSearchClick}>Поиск</button>
      <button onClick={onRefresh}>Обновить</button>
    </div>
  );
}
