import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ActivitiesPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await axios.get('/activities', { params: { limit: 50 } });
        setItems(Array.isArray(res.data) ? res.data : []);
      } finally { setLoading(false); }
    };
    load();
  }, []);

  return (
    <div className="container py-3">
      <h4 className="mb-3">Recent Activities</h4>
      {loading && <div className="text-muted">Loading...</div>}
      {!loading && !items.length && <div className="text-muted">No activity yet</div>}
      <div className="list-group">
        {items.map(a => (
          <div key={a._id} className="list-group-item">
            <div className="d-flex justify-content-between">
              <div>
                <span className="badge bg-secondary text-capitalize me-2">{a.actorRole}</span>
                <strong>{a.actorEmail}</strong> — {a.type}
                <div className="text-muted small">{a.description}</div>
              </div>
              <div className="text-muted small">{new Date(a.createdAt).toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivitiesPage;
