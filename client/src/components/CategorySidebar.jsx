import React from "react";
import { Link } from "react-router-dom";

export default function CategorySidebar({ categories }) {
  const categoryIcons = {
    electronics: "📱",
    fashion: "👗",
    home: "🏠",
    beauty: "💄",
    sports: "⚽",
    books: "📚",
    toys: "🧸",
    food: "🍔",
    health: "💊",
    automotive: "🚗",
  };

  const getIcon = (name) => {
    const key = name?.toLowerCase();
    return categoryIcons[key] || "📦";
  };

  return (
    <aside className="sidebar">
      <h3 className="sidebarTitle">Categories</h3>
      <ul className="catList">
        {categories.map((cat) => (
          <li key={cat._id}>
            <Link to={`/category/${cat.slug}`}>
              <button className="catBtn">
                <span style={{ fontSize: '20px' }}>{getIcon(cat.name)}</span>
                <span>{cat.name}</span>
              </button>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
