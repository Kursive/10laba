import React from "react";

export default function NewsItem({ item, onOpen }) {
  return (
    <article className="card" onClick={onOpen} role="button" tabIndex={0}>
      {item.urlToImage ? (
        <img src={item.urlToImage} alt={item.title} className="card-img" />
      ) : (
        <div className="card-img placeholder">No image</div>
      )}
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-excerpt">{item.description}</p>
        <div className="card-meta">
          <small>{item.source?.name || ""}</small>
          <small>{item.publishedAt ? new Date(item.publishedAt).toLocaleString() : ""}</small>
        </div>
      </div>
    </article>
  );
}
