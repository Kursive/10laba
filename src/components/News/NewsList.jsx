import React from "react";
import noImage from "D:/2курс/Frontend/lab10/ai-webapp/src/assets/no-image.png"; // Путь к локальной заглушке

export default function NewsList({ news, onSelect }) {
  return (
    <div className="news-list">
      {news.map((item, index) => (
        <div
          className="news-item"
          key={item.id || index} // уникальный ключ
          onClick={() => onSelect(item)}
        >
          <img
            src={item.urlToImage || noImage} // локальная заглушка
            alt={item.title}
          />
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
