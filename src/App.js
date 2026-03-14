import React, { useEffect, useReducer } from "react";

// reducer for news state
const newsReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };

    case "FETCH_SUCCESS":
      return { ...state, loading: false, results: action.payload };

    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default function NewsDataFeed() {
  const [state, dispatch] = useReducer(newsReducer, {
    results: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const API_KEY = "pub_51d2be1deae645dd99d88b44fc90c098";
    const url = `https://newsdata.io/api/1/latest?apikey=${API_KEY}&language=en`;

    dispatch({ type: "FETCH_START" });

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          dispatch({ type: "FETCH_SUCCESS", payload: data.results });
        } else {
          throw new Error("API Error");
        }
      })
      .catch((err) =>
        dispatch({ type: "FETCH_ERROR", payload: err.message })
      );
  }, []);

  if (state.loading) return <h2>Scanning the globe for news...</h2>;
  if (state.error) return <p style={{ color: "red" }}>Error: {state.error}</p>;

  return (
    <div>
      <h1>News Feed</h1>
      <ul>
        {state.results.map((t, index) => (
          <li key={index}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}

