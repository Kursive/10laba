const API_KEY = "84dcfe255c8c40958cff0146b2d46390"; 
const BASE = "https://newsapi.org/v2/everything";

export async function fetchNews({ q = "news", page = 1, pageSize = 9, category = "", signal }) {
  try {
    const url = new URL(BASE);

    // Формируем query
    let query = q || "news";
    if (category) {
      query += ` AND ${category}`; // простая фильтрация по категории
    }

    url.searchParams.set("apiKey", API_KEY);
    url.searchParams.set("pageSize", pageSize);
    url.searchParams.set("page", page);
    url.searchParams.set("q", query);

    const res = await fetch(url, { signal });
    const data = await res.json();

    if (data.status !== "ok" || !Array.isArray(data.articles)) {
      console.error("API error:", data);
      return [];
    }

    // Добавляем уникальный id для каждой статьи
    return data.articles.map((article, index) => ({
      id: `${page}-${index}`, // уникальный ключ для React
      title: article.title,
      description: article.description,
      url: article.url,
      urlToImage: article.urlToImage
    }));
  } catch (err) {
    if (err.name === "AbortError") return [];
    console.error("Fetch error:", err);
    return [];
  }
}
