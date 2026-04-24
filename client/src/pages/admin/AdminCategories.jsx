import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminCategories() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", slug: "" });
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const { data } = await api.get("/api/admin/categories");
    setList(data);
  }
  useEffect(() => { load(); }, []);

  async function save() {
    if (editingId) await api.put(`/api/admin/categories/${editingId}`, form);
    else await api.post("/api/admin/categories", form);
    setForm({ name: "", slug: "" });
    setEditingId(null);
    await load();
  }

  return (
    <div className="container page">
      <h2>Admin: Categories CRUD</h2>

      <div className="card formGrid">
        <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
        <input placeholder="Slug" value={form.slug} onChange={(e)=>setForm({...form, slug:e.target.value})}/>
        <button className="primaryBtn" onClick={save}>{editingId ? "Update" : "Create"}</button>
      </div>

      <div className="table">
        {list.map((c) => (
          <div className="tRow" key={c._id}>
            <div className="tMain">
              <b>{c.name}</b>
              <div className="muted">{c.slug}</div>
            </div>
            <div className="tActions">
              <button className="linkBtn" onClick={() => { setEditingId(c._id); setForm({ name:c.name, slug:c.slug }); }}>Edit</button>
              <button className="danger" onClick={async () => { await api.delete(`/api/admin/categories/${c._id}`); await load(); }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
