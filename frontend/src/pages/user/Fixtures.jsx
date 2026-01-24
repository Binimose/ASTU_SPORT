import { useEffect, useState } from 'react';

export default function Fixtures() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/matches', { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load fixtures');
        const data = await res.json();
        setMatches(data.matches || data || []);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  if (loading) return <div className="p-6">Loading fixtures...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Fixtures</h1>
      {matches.length === 0 ? (
        <div className="text-gray-500">No fixtures available.</div>
      ) : (
        <ul className="space-y-3">
          {matches.map(m => (
            <li key={m.id} className="p-4 bg-white rounded shadow-sm flex justify-between">
              <div>
                <div className="font-medium">{m.homeTeam?.name || 'Home'} vs {m.awayTeam?.name || 'Away'}</div>
                <div className="text-sm text-gray-500">{m.date ? new Date(m.date).toLocaleString() : 'Date TBA'}</div>
              </div>
              <div className="text-lg font-semibold">{m.homeScore != null && m.awayScore != null ? `${m.homeScore} - ${m.awayScore}` : ''}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
