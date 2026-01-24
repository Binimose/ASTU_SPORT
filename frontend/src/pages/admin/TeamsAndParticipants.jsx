// src/pages/admin/TeamsAndParticipants.jsx
import { useEffect, useState } from 'react';
import { 
  UsersRound, Plus, Edit, Trash2, UserPlus, UserMinus, AlertTriangle, 
  Shield, Save, X, Search, Filter, Shirt, Users, Trophy 
} from 'lucide-react';

export default function TeamsAndParticipants() {
  const [activeTab, setActiveTab] = useState('teams');
  const [teams, setTeams] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false);

  const [teamForm, setTeamForm] = useState({
    name: '',
    shortName: '',
    department: '',
    color: '#7C3AED',
    logo: '',
    tournamentId: '',
    coachId: '',
  });

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('Not authenticated');

        // Tournaments
        const tourRes = await fetch('http://localhost:5000/api/tournaments', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!tourRes.ok) throw new Error('Failed to load tournaments');
        const tourData = await tourRes.json();
        setTournaments(Array.isArray(tourData) ? tourData : []);

        // Teams
        const teamRes = await fetch('http://localhost:5000/api/teams', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!teamRes.ok) throw new Error('Failed to load teams');
        const teamData = await teamRes.json();
        setTeams(Array.isArray(teamData) ? teamData : teamData.teams || []);

        // Participants
        const partRes = await fetch('http://localhost:5000/api/participants', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!partRes.ok) throw new Error('Failed to load participants');
        const partData = await partRes.json();
        setParticipants(Array.isArray(partData) ? partData : partData.participants || []);

      } catch (err) {
        setError(err.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/teams', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(teamForm),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to create team');
      }

      const newTeam = await res.json();
      setTeams(prev => [...prev, newTeam.team || newTeam]);
      setShowCreateTeamModal(false);
      setTeamForm({
        name: '',
        shortName: '',
        department: '',
        color: '#7C3AED',
        logo: '',
        tournamentId: '',
        coachId: '',
      });

      alert('Team created successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-8">
      {/* Header + Tabs */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Teams & Participants</h1>
          <p className="text-gray-600 mt-1">Manage teams, players, coaches and assignments</p>
        </div>

        <div className="flex gap-3 bg-white p-1 rounded-lg shadow-sm">
          <button
            onClick={() => setActiveTab('teams')}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              activeTab === 'teams' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Manage Teams
          </button>
          <button
            onClick={() => setActiveTab('participants')}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              activeTab === 'participants' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Players & Coaches
          </button>
          <button
            onClick={() => setActiveTab('positions')}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              activeTab === 'positions' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Player Positions
          </button>
        </div>
      </div>

      {/* Manage Teams Tab */}
      {activeTab === 'teams' && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">All Teams</h2>
            <button
              onClick={() => setShowCreateTeamModal(true)}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2 font-medium shadow-md"
            >
              <Plus size={20} />
              Create New Team
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
              {error}
            </div>
          ) : teams.length === 0 ? (
            <div className="text-center text-gray-500 p-12 bg-white rounded-xl shadow">
              No teams created yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teams.map(t => (
                <div 
                  key={t.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{t.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {t.shortName} • {t.department}
                        </p>
                      </div>
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: t.color || '#7C3AED' }}
                      >
                        {t.shortName?.[0] || t.name?.[0]}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <p className="font-medium">Tournament</p>
                        <p>{t.tournament?.name || '—'}</p>
                      </div>
                      <div>
                        <p className="font-medium">Coach</p>
                        <p>{t.coach?.user?.fullName || 'No coach'}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <button className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-medium py-2 rounded-lg transition">
                        View Details
                      </button>
                      <button className="p-2 text-gray-600 hover:text-indigo-700 rounded hover:bg-indigo-50 transition">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 text-red-600 hover:text-red-800 rounded hover:bg-red-50 transition">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Players & Coaches Tab */}
      {activeTab === 'participants' && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">All Players & Coaches</h2>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2 font-medium shadow-md">
              <UserPlus size={20} />
              Add Participant
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
              {error}
            </div>
          ) : participants.length === 0 ? (
            <div className="text-center text-gray-500 p-12 bg-white rounded-xl shadow">
              No participants added yet.
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Team</th>
                      <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase">Jersey</th>
                      <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase">Position</th>
                      <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {participants.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{p.user?.fullName}</div>
                          <div className="text-sm text-gray-500">{p.user?.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            p.coachedTeamId ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {p.coachedTeamId ? 'Coach' : 'Player'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {p.team?.name || '—'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-600">
                          {p.jerseyNumber || '—'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-600">
                          {p.position || '—'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <div className="flex justify-center gap-3">
                            <button className="text-blue-600 hover:text-blue-800">
                              <Edit size={18} />
                            </button>
                            <button className="text-red-600 hover:text-red-800">
                              <UserMinus size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* Player Positions Tab */}
      {activeTab === 'positions' && (
        <div className="bg-white rounded-xl shadow border p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Player Positions Reference</h2>
          <p className="text-gray-600 mb-8">
            These are the standard positions used in the league (enum in database).
            Coaches assign positions when adding players to teams.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Shield size={32} className="text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">GK - Goalkeeper</h3>
              <p className="text-sm text-gray-600 mt-2">
                Primary role: save shots, organize defense
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                <Users size={32} className="text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">DEF - Defender</h3>
              <p className="text-sm text-gray-600 mt-2">
                Prevent goals, win tackles, start attacks
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
                <Trophy size={32} className="text-yellow-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">MID - Midfielder</h3>
              <p className="text-sm text-gray-600 mt-2">
                Control game, link defense & attack, box-to-box
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <Goal size={32} className="text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">FWD - Forward</h3>
              <p className="text-sm text-gray-600 mt-2">
                Score goals, create chances, finish attacks
              </p>
            </div>
          </div>

          <div className="mt-12 text-center text-gray-500">
            <p>Positions are fixed in the database (enum PlayerPosition).</p>
            <p className="mt-2">You can assign them when adding players to teams.</p>
          </div>
        </div>
      )}

      {/* Create Team Modal */}
      {showCreateTeamModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-gray-900">Create New Team</h2>
              <button onClick={() => setShowCreateTeamModal(false)}>
                <X size={28} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            <form onSubmit={handleCreateTeam} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Team Name *</label>
                <input
                  type="text"
                  value={teamForm.name}
                  onChange={e => setTeamForm({...teamForm, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Short Name (optional)</label>
                <input
                  type="text"
                  value={teamForm.shortName}
                  onChange={e => setTeamForm({...teamForm, shortName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. ASTU FC"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                <input
                  type="text"
                  value={teamForm.department}
                  onChange={e => setTeamForm({...teamForm, department: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Color (hex)</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={teamForm.color}
                      onChange={e => setTeamForm({...teamForm, color: e.target.value})}
                      className="w-12 h-12 rounded border"
                    />
                    <input
                      type="text"
                      value={teamForm.color}
                      onChange={e => setTeamForm({...teamForm, color: e.target.value})}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="#7C3AED"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL (optional)</label>
                  <input
                    type="url"
                    value={teamForm.logo}
                    onChange={e => setTeamForm({...teamForm, logo: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tournament *</label>
                <select
                  value={teamForm.tournamentId}
                  onChange={e => setTeamForm({...teamForm, tournamentId: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select Tournament</option>
                  {tournaments.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.season})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Coach (optional)</label>
                <select
                  value={teamForm.coachId}
                  onChange={e => setTeamForm({...teamForm, coachId: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">No coach yet</option>
                  {/* Populate from approved coaches - add later */}
                </select>
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setShowCreateTeamModal(false)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium shadow-sm flex items-center gap-2"
                >
                  <Save size={18} />
                  Create Team
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}