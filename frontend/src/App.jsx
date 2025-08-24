import React, { useState, useEffect } from "react";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [urls, setUrls] = useState([]);

  // fetch saved URLs on page load
  useEffect(() => {
    fetch("http://localhost:5000/api/urls")
      .then((res) => res.json())
      .then((data) => setUrls(data));
  }, []);

  const handleSubmit = async (e) => {
    if (!longUrl) return alert("Please enter a URL");
    require();
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl }),
    });
    const data = await res.json();
    setShortUrl(data.shortUrl);

    // refresh list
    const updated = await fetch("http://localhost:5000/api/urls");
    setUrls(await updated.json());
  };

  return (
    <div style={{ padding: "20px", flex: "row" }}>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="Enter URL"
        />
        <button type="submit">Shorten</button>
      </form>

      {shortUrl && (
        <p>
          Short URL: <a href={shortUrl}>{shortUrl}</a>
        </p>
      )}

      <h2>All Links</h2>
      <ul>
        {urls.map((u) => (
          <li key={u._id}>
            <a href={u.shortUrl}>{u.shortUrl}</a> → {u.longUrl} | Clicks:
            {u.clicks}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
