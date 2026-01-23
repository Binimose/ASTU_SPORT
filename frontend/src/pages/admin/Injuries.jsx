// src/pages/admin/Injuries.jsx
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Clock,
  User,
  Activity,
  Save,
  X,
  Search,
  Filter,
  CheckCircle,
  Loader2,
} from "lucide-react";

export default function Injuries() {
  const [injuries, setInjuries] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [formData, setFormData] = useState({
    participantId: "",
    matchId: "",
    injuryType: "",
    severity: "MILD",
    expectedRecovery: "",
    status: "Active",
    notes: "",
  });

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Not authenticated");

        // Injuries
        const injRes = await fetch("http://localhost:5000/api/injuries", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!injRes.ok) throw new Error("Failed to load injuries");
        const injData = await injRes.json();
        setInjuries(Array.isArray(injData) ? injData : injData.injuries || []);

        // Participants (for dropdown)
        const partRes = await fetch("http://localhost:5000/api/participants", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!partRes.ok) throw new Error("Failed to load participants");
        const partData = await partRes.json();
        setParticipants(
          Array.isArray(partData) ? partData : partData.participants || [],
        );

        // Matches (for dropdown)
        const matchRes = await fetch("http://localhost:5000/api/matches", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!matchRes.ok) throw new Error("Failed to load matches");
        const matchData = await matchRes.json();
        setMatches(Array.isArray(matchData) ? matchData : []);
      } catch (err) {
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCreateInjury = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.participantId || !formData.injuryType || !formData.severity) {
      setError("Participant, injury type, and severity are required");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/injuries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          status: formData.status || "Active",
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to create injury report");
      }

      const newInjury = await res.json();
      setInjuries((prev) => [...prev, newInjury.injury || newInjury]);
      setShowCreateModal(false);
      setFormData({
        participantId: "",
        matchId: "",
        injuryType: "",
        severity: "MILD",
        expectedRecovery: "",
        status: "Active",
        notes: "",
      });

      alert("Injury report created successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toUpperCase()) {
      case "MILD":
        return "bg-green-100 text-green-800";
      case "MODERATE":
        return "bg-yellow-100 text-yellow-800";
      case "SEVERE":
        return "bg-orange-100 text-orange-800";
      case "CRITICAL":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Injury Reports
          </h1>
          <p className="text-gray-600 mt-1">
            Track and manage player injuries across the league
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition flex items-center gap-2 font-medium shadow-md"
        >
          <Plus size={20} />
          Report New Injury
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-12 w-12 animate-spin text-indigo-600" />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-8 rounded-xl text-center">
          <AlertTriangle size={32} className="mx-auto mb-4" />
          {error}
        </div>
      ) : injuries.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center text-gray-600">
          No injury reports recorded yet.
          <br />
          Click "Report New Injury" to add the first one.
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Player
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Injury Type
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Severity
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expected Recovery
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Match
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reported
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {injuries.map((injury) => (
                  <tr
                    key={injury.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <User size={20} className="text-gray-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {injury.participant?.user?.fullName ||
                              "Unknown Player"}
                          </div>
                          <div className="text-xs text-gray-500">
                            {injury.participant?.user?.email || "—"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {injury.injuryType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${getSeverityColor(injury.severity)}`}
                      >
                        {injury.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-600">
                      {injury.expectedRecovery
                        ? new Date(injury.expectedRecovery).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          injury.status === "Active"
                            ? "bg-red-100 text-red-800"
                            : injury.status === "Recovering"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {injury.status || "Active"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-600">
                      {injury.match
                        ? `Match #${injury.matchId.slice(0, 6)}`
                        : "Training"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {new Date(
                        injury.reportedAt || injury.createdAt,
                      ).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center gap-3">
                        <button className="text-blue-600 hover:text-blue-800">
                          <Edit size={18} />
                        </button>
                        <button className="text-red-600 hover:text-red-800">
                          <Trash2 size={18} />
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

      {/* Create Injury Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-gray-900">
                Report New Injury
              </h2>
              <button onClick={() => setShowCreateModal(false)}>
                <X size={28} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            <form onSubmit={handleCreateInjury} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Player / Participant *
                </label>
                <select
                  value={formData.participantId}
                  onChange={(e) =>
                    setFormData({ ...formData, participantId: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select Player</option>
                  {participants.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.user?.fullName} ({p.team?.name || "No team"})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Related Match (optional)
                </label>
                <select
                  value={formData.matchId}
                  onChange={(e) =>
                    setFormData({ ...formData, matchId: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">No match (training/other)</option>
                  {matches.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.homeTeam?.name} vs {m.awayTeam?.name} (
                      {new Date(m.date).toLocaleDateString()})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Injury Type *
                </label>
                <input
                  type="text"
                  value={formData.injuryType}
                  onChange={(e) =>
                    setFormData({ ...formData, injuryType: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Ankle sprain, Hamstring tear"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Severity *
                  </label>
                  <select
                    value={formData.severity}
                    onChange={(e) =>
                      setFormData({ ...formData, severity: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  >
                    <option value="MILD">Mild</option>
                    <option value="MODERATE">Moderate</option>
                    <option value="SEVERE">Severe</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expected Recovery
                  </label>
                  <input
                    type="date"
                    value={formData.expectedRecovery}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        expectedRecovery: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Active">Active</option>
                  <option value="Recovering">Recovering</option>
                  <option value="Recovered">Recovered</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows="3"
                  placeholder="Additional details, symptoms, treatment plan..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium shadow-sm flex items-center gap-2"
                >
                  <AlertTriangle size={18} />
                  Report Injury
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
