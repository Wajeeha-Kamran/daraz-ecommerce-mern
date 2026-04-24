import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminProducts() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title: "", pricePKR: "", rating: "", imageUrl: "", categorySlug: "", description: "", stock: "" });
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const { data } = await api.get("/api/admin/products");
    setList(data);
  }

  useEffect(() => { load(); }, []);

  async function save() {
    if (editingId) await api.put(`/api/admin/products/${editingId}`, form);
    else await api.post("/api/admin/products", form);
    setForm({ title: "", pricePKR: "", rating: "", imageUrl: "", categorySlug: "", description: "", stock: "" });
    setEditingId(null);
    await load();
  }

  return (
    <div className="container page">
      <h2>Admin: Products CRUD</h2>

      <div className="card formGrid">
        <input
          placeholder="Product Title (e.g., Premium Laptop)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Price in PKR (e.g., 75000)"
          type="number"
          value={form.pricePKR}
          onChange={(e) => setForm({ ...form, pricePKR: e.target.value })}
        />
        <input
          placeholder="Rating (0-5, e.g., 4.5)"
          type="number"
          step="0.1"
          min="0"
          max="5"
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
        />
        <input
          placeholder="Image URL (e.g., /products/laptop.jpg)"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
        />
        <input
          placeholder="Category Slug (e.g., electronics - auto-created if new)"
          value={form.categorySlug}
          onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
        />
        <input
          placeholder="Stock Quantity (e.g., 50)"
          type="number"
          min="0"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />
        <textarea
          placeholder="Product Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button className="primaryBtn" onClick={save}>{editingId ? "Update" : "Create"}</button>
        {editingId && <button className="linkBtn outline" onClick={() => { setEditingId(null); setForm({ title: "", pricePKR: "", rating: "", imageUrl: "", categorySlug: "", description: "", stock: "" }); }}>Cancel</button>}
      </div>

      <div className="table">
        {list.map((p) => (
          <div className="tRow" key={p._id}>
            <div className="tMain">
              <b>{p.title}</b>
              <div className="muted">{p.categorySlug} • Rs. {p.pricePKR} • Stock: {p.stock || 0}</div>
            </div>
            <div className="tActions">
              <button className="linkBtn" onClick={() => { setEditingId(p._id); setForm({ title: p.title, pricePKR: p.pricePKR, rating: p.rating, imageUrl: p.imageUrl, categorySlug: p.categorySlug, description: p.description, stock: p.stock || 0 }); }}>Edit</button>
              <button className="danger" onClick={async () => { await api.delete(`/api/admin/products/${p._id}`); await load(); }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
