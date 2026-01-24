import { useEffect, useState } from 'react';

export default function Polls() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPolls = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/polls', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to load polls');
        const data = await res.json();
        setPolls(data.polls || data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPolls();
  }, []);

  if (loading) return <div className="p-6">Loading polls...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Active Polls</h1>
      {polls.length === 0 ? (
        <div className="text-gray-500">No active polls.</div>
      ) : (
        <ul className="space-y-3">
          {polls.map(p => (
            <li key={p.id} className="p-4 bg-white rounded shadow-sm">
              <div className="font-medium">{p.title}</div>
              <div className="text-sm text-gray-600">Ends: {p.endsAt ? new Date(p.endsAt).toLocaleString() : '—'}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
