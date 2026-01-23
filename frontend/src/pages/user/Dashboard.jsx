// src/pages/user/Dashboard.jsx
import { useEffect, useState } from 'react';
import {
  Calendar,
  Clock,
  Trophy,
  Users,
  AlertCircle,
  ArrowRight,
  Loader2,
  BarChart3,
} from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [standings, setStandings] = useState([]);
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('Not logged in');

        // 1. Profile
        const userRes = await fetch('http://localhost:5000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const userData = await userRes.json();
        setUser(userData.user || userData);

        // 2. Matches
        const matchRes = await fetch(
          'http://localhost:5000/api/matches?status=SCHEDULED&limit=5',
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const matchData = await matchRes.json();
        setUpcomingMatches(matchData.matches || []);

        // 3. Standings (FIXED)
        const tournamentId = 1; // 🔴 replace with real selected tournament later
        const standingsRes = await fetch(
          `http://localhost:5000/api/standings?tournamentId=${tournamentId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const standingsData = await standingsRes.json();
        setStandings(standingsData.standings || []);

        // 4. Polls
        const pollsRes = await fetch('http://localhost:5000/api/polls', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const pollsData = await pollsRes.json();
        setPolls(
          pollsData.polls?.filter(p => new Date(p.endsAt) > new Date()) || []
        );
      } catch (err) {
        setError(err.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-purple-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 mx-auto mb-4 text-red-500" />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white p-8 space-y-12">
      <h1 className="text-4xl font-black">
        Welcome back, {user?.fullName?.split(' ')[0] || 'Player'}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-gray-900">
          <Users className="mb-3" />
          <p className="text-2xl font-bold">{user?.role}</p>
        </div>

        <div className="p-6 rounded-2xl bg-gray-900">
          <Calendar className="mb-3" />
          <p>
            {upcomingMatches[0]
              ? `${upcomingMatches[0].homeTeam?.name} vs ${upcomingMatches[0].awayTeam?.name}`
              : 'No upcoming matches'}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gray-900">
          <BarChart3 className="mb-3" />
          <p className="text-2xl font-bold">{polls.length} Active Polls</p>
        </div>
      </div>

      <section>
        <h2 className="text-3xl font-bold mb-4">League Table</h2>
        {standings.length === 0 ? (
          <p>No standings available</p>
        ) : (
          <table className="w-full">
            <tbody>
              {standings.slice(0, 6).map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td>{s.team?.name}</td>
                  <td>{s.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
