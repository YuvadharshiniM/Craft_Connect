import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UsersPage = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true); setError('');
      try {
        const res = await axios.get('/api/auth/all-users', { params: { role: 'admin' } });
        if (res.data?.success) setUsers(res.data.users||[]); else setError(res.data?.message||'Failed to load');
      } catch (e) { setError('Network error'); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  return (
    <div className="container py-3">
      <h4 className="mb-3">All Users</h4>
      {loading && <div className="text-muted">Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="table table-striped">
          <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map((u,i)=> (
              <tr key={u._id}>
                <td>{i+1}</td>
                <td>{u.name||''}</td>
                <td>{u.email||''}</td>
                <td>{u.role||''}</td>
                <td>{new Date(u.createdAt).toLocaleString()}</td>
                <td>
                  <button className="btn btn-sm btn-danger" onClick={async ()=>{
                    if (!window.confirm('Delete this user permanently?')) return;
                    try{
                      const res = await axios.delete(`/admin/user/${encodeURIComponent(u._id)}`);
                      if (res.data?.success) setUsers(prev => prev.filter(x => x._id !== u._id));
                      else alert(res.data?.message || 'Failed');
                    } catch (e) { alert('Error deleting user'); }
                  }}>Delete</button>
                </td>
              </tr>
            ))}
            {!users.length && !loading && <tr><td colSpan="5" className="text-center">No users</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
