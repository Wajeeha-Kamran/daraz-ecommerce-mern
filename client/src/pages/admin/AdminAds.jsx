import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminAds() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title: "", imageKey: "", relatedCategorySlugs: "" });
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const { data } = await api.get("/api/admin/ads");
    setList(data);
  }
  useEffect(() => { load(); }, []);

  async function save() {
    const payload = {
      title: form.title,
      imageKey: form.imageKey,
      relatedCategorySlugs: form.relatedCategorySlugs.split(",").map(s => s.trim()).filter(Boolean)
    };
    if (editingId) await api.put(`/api/admin/ads/${editingId}`, payload);
    else await api.post("/api/admin/ads", payload);

    setForm({ title: "", imageKey: "", relatedCategorySlugs: "" });
    setEditingId(null);
    await load();
  }

  return (
    <div className="container page">
      <h2>Admin: Ads CRUD</h2>

      <div className="card formGrid">
        <input placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})}/>
        <input placeholder="imageKey (e.g. grand_sale_ad.avif)" value={form.imageKey} onChange={(e)=>setForm({...form, imageKey:e.target.value})}/>
        <input placeholder="relatedCategorySlugs (comma separated)" value={form.relatedCategorySlugs} onChange={(e)=>setForm({...form, relatedCategorySlugs:e.target.value})}/>
        <button className="primaryBtn" onClick={save}>{editingId ? "Update" : "Create"}</button>
      </div>

      <div className="table">
        {list.map((a) => (
          <div className="tRow" key={a._id}>
            <div className="tMain">
              <b>{a.title}</b>
              <div className="muted">{a.imageKey}</div>
            </div>
            <div className="tActions">
              <button className="linkBtn" onClick={() => {
                setEditingId(a._id);
                setForm({ title:a.title, imageKey:a.imageKey, relatedCategorySlugs:a.relatedCategorySlugs.join(", ") });
              }}>Edit</button>
              <button className="danger" onClick={async () => { await api.delete(`/api/admin/ads/${a._id}`); await load(); }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
