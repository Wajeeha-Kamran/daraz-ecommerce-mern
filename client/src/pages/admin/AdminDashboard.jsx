import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await api.get("/api/admin/stats");
      setStats(data);
    })();
  }, []);

  if (!stats) return <div className="container page">Loading admin stats...</div>;

  return (
    <div className="container page">
      <h2>Admin Dashboard</h2>
      <div className="adminGrid">
        <div className="adminStat"><b>Users</b><div>{stats.users}</div></div>
        <div className="adminStat"><b>Products</b><div>{stats.products}</div></div>
        <div className="adminStat"><b>Categories</b><div>{stats.categories}</div></div>
        <div className="adminStat"><b>Ads</b><div>{stats.ads}</div></div>
        <div className="adminStat"><b>Orders</b><div>{stats.orders}</div></div>
      </div>
    </div>
  );
}
