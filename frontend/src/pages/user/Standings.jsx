import { useEffect, useState } from 'react';

export default function Standings() {
  const [tournaments, setTournaments] = useState([]);
  const [selected, setSelected] = useState('');
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const tRes = await fetch('http://localhost:5000/api/tournaments', { headers: { Authorization: `Bearer ${token}` } });
        const tData = await tRes.json();
        const list = tData.tournaments || tData || [];
        setTournaments(list);
        if (list.length > 0) setSelected(list[0].id);
      } catch (err) {
        setError(err.message);
      } finally { setLoading(false); }
    };
    load();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const loadStandings = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/standings?tournamentId=${selected}`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await res.json();
        setStandings(data.standings || data || []);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    };
    loadStandings();
  }, [selected]);

  if (loading) return <div className="p-6">Loading standings...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">League Standings</h1>
      <div className="mb-4">
        <select value={selected} onChange={e => setSelected(e.target.value)} className="px-3 py-2 border rounded">
          <option value="">Select tournament</option>
          {tournaments.map(t => <option key={t.id} value={t.id}>{t.name} ({t.season})</option>)}
        </select>
      </div>
      {standings.length === 0 ? (<div className="text-gray-500">No standings yet.</div>) : (
        <table className="w-full bg-white rounded shadow-sm">
          <thead><tr><th className="p-2">Pos</th><th className="p-2">Team</th><th className="p-2">Pts</th></tr></thead>
          <tbody>
            {standings.map((s, i) => (
              <tr key={s.id} className="border-t"><td className="p-2">{i+1}</td><td className="p-2">{s.team?.name}</td><td className="p-2">{s.points}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
