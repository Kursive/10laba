import React from "react";

export default function Modal({ news, onClose }) {
  if (!news) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <span className="modal-close" onClick={onClose}>×</span>
        <h2>{news.title}</h2>
        <p>{news.content || news.description}</p>
      </div>
    </div>
  );
}
