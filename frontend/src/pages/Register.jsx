import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', phone: '', department: '',
    studentId: '', batch: '', role: 'PLAYER'
  });
  const [idFront, setIdFront] = useState(null);
  const [idBack, setIdBack] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (idFront) data.append('idFront', idFront);
    if (idBack) data.append('idBack', idBack);

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error || 'Registration failed');

      alert('Registration successful! Waiting for approval.');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-indigo-900 p-4">
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-10">
        <h1 className="text-4xl font-black text-white text-center mb-10">Register</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Your form fields here — same as before */}
          {/* ... fullName, email, password, phone, department, studentId, batch, role ... */}

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white mb-2">ID Front</label>
              <input type="file" onChange={e => setIdFront(e.target.files[0])} required className="w-full p-3 bg-white/20 rounded-xl" />
            </div>
            <div>
              <label className="block text-white mb-2">ID Back</label>
              <input type="file" onChange={e => setIdBack(e.target.files[0])} required className="w-full p-3 bg-white/20 rounded-xl" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>

          {error && <p className="text-red-400 text-center">{error}</p>}
        </form>

        <p className="mt-6 text-center text-white">
          Already have an account? <a href="/login" className="text-purple-300 underline">Login</a>
        </p>
      </div>
    </div>
  );
}