import { useEffect, useState } from 'react';

export default function MyTeam() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/teams', { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load teams');
        const data = await res.json();
        setTeams(data.teams || data || []);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  if (loading) return <div className="p-6">Loading teams...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Teams</h1>
      {teams.length === 0 ? (
        <div className="text-gray-500">No teams found.</div>
      ) : (
        <ul className="space-y-3">
          {teams.map(t => (
            <li key={t.id} className="p-4 bg-white rounded shadow-sm">
              <div className="font-medium">{t.name}</div>
              <div className="text-sm text-gray-500">{t.department}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
