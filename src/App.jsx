import React, { useEffect, useRef, useState } from "react";
import { fetchNews } from "./api/newsApi";
import Filters from "./components/News/Filters";
import NewsList from "./components/News/NewsList";
import LoadMore from "./components/News/LoadMore";
import Modal from "./components/News/Modal";
import './index.css';

export default function App() {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const abortRef = useRef(null);

  // загружаем новости при изменении category или query
  useEffect(() => { 
    setPage(1); 
    load(true); 
  }, [category, query]);

  // догружаем при смене страницы
  useEffect(() => { 
    if (page !== 1) load(false); 
  }, [page]);

  async function load(reset = false) {
    if (abortRef.current) abortRef.current.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    try {
      if (reset) { setLoading(true); setError(null); }
      else setLoadingMore(true);

      const usePage = reset ? 1 : page;
      const res = await fetchNews({ category, q: query, page: usePage, pageSize: 9, signal: ctrl.signal });

      if (reset) setNews(res);
      else setNews(prev => [...prev, ...res]);

      setHasMore(res.length >= 9);
    } catch (err) {
      if (err.name !== "AbortError") setError(err);
    } finally { reset ? setLoading(false) : setLoadingMore(false); }
  }

  const handleSearch = (searchTerm) => {
    setQuery(searchTerm);
  };

  const handleRefresh = () => {
    setQuery("");
    setCategory("");
    setPage(1);
    load(true);
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="brand">News Feed</h1>
        <Filters
          category={category}
          setCategory={setCategory}
          onSearch={handleSearch}
          onRefresh={handleRefresh}
        />
      </header>

      {loading && <p className="text-center">Загрузка...</p>}
      {error && <p className="error">{error.message}</p>}
      {!loading && news.length === 0 && <p className="text-center">Нет новостей.</p>}

      <NewsList news={news} onSelect={setSelected} />

      {hasMore && (
        <div className="load-more">
          <LoadMore onClick={() => setPage(p => p + 1)} loading={loadingMore} />
        </div>
      )}

      <Modal news={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
