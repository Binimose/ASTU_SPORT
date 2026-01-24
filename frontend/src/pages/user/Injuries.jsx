import { useEffect, useState } from 'react';

export default function Injuries() {
  const [injuries, setInjuries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInjuries = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/injuries', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to load injuries');
        const data = await res.json();
        setInjuries(data.injuries || data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchInjuries();
  }, []);

  if (loading) return <div className="p-6">Loading injuries...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Injury Reports</h1>
      {injuries.length === 0 ? (
        <div className="text-gray-500">No injuries reported.</div>
      ) : (
        <ul className="space-y-3">
          {injuries.map(i => (
            <li key={i.id} className="p-4 bg-white rounded shadow-sm">
              <div className="font-medium">{i.playerName || i.description}</div>
              <div className="text-sm text-gray-600">{i.details || i.description}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
