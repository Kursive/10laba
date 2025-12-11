import React from "react";

export default function LoadMore({ onClick, loading }) {
  return (
    <button onClick={onClick} disabled={loading} className="load-more-button">
      {loading ? "Загрузка..." : "Загрузить ещё"}
    </button>
  );
}
