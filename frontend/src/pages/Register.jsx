import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    department: '',
    studentId: '',
    batch: '',
    role: 'PLAYER',
  });
  const [idFront, setIdFront] = useState(null);
  const [idBack, setIdBack] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' }); // type: 'success' or 'error'
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (idFront) data.append('idFront', idFront);
    if (idBack) data.append('idBack', idBack);

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error || 'Registration failed');

      // ✅ Success message
      setMessage({ text: '🎉 Registration successful! Your account is waiting for approval.', type: 'success' });

      setTimeout(() => navigate('/login'), 2000); // Redirect after 2 seconds
    } catch (err) {
      // ❌ Friendly error messages
      let friendlyMessage = 'Oops! Something went wrong.';
      if (err.message.includes('Email already exists')) friendlyMessage = '⚠️ This email is already registered.';
      else if (err.message.includes('Student ID already exists')) friendlyMessage = '⚠️ This student ID is already used.';
      else if (err.message.includes('All fields')) friendlyMessage = '⚠️ Please fill in all required fields.';

      setMessage({ text: friendlyMessage, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-purple-900 to-indigo-900 p-4 relative">

      {/* ASTU PL logo */}
      <div className="absolute top-4 left-4 text-white font-extrabold text-2xl">
        ASTU PL
      </div>

      {/* Spacer */}
      <div className="h-16"></div>

      {/* Smaller card */}
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-8 mt-4">
        <h1 className="text-4xl font-black text-white text-center mb-8">Register</h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block text-white mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full p-3 bg-white/20 rounded-xl text-white placeholder-white"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 bg-white/20 rounded-xl text-white placeholder-white"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full p-3 bg-white/20 rounded-xl text-white placeholder-white"
              placeholder="Enter your password"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-white mb-1">Phone (optional)</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 bg-white/20 rounded-xl text-white placeholder-white"
              placeholder="Enter your phone number"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-white mb-1">Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full p-3 bg-white/20 rounded-xl text-white placeholder-white"
              placeholder="Enter your department"
            />
          </div>

          {/* Student ID */}
          <div>
            <label className="block text-white mb-1">Student ID</label>
            <input
              type="text"
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              required
              className="w-full p-3 bg-white/20 rounded-xl text-white placeholder-white"
              placeholder="Enter your student ID"
            />
          </div>

          {/* Batch */}
          <div>
            <label className="block text-white mb-1">Batch (optional)</label>
            <input
              type="text"
              name="batch"
              value={formData.batch}
              onChange={handleChange}
              className="w-full p-3 bg-white/20 rounded-xl text-white placeholder-white"
              placeholder="Enter your batch"
            />
          </div>

          {/* ID Uploads */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-white mb-1">ID Front</label>
              <input
                type="file"
                onChange={(e) => setIdFront(e.target.files[0])}
                required
                className="w-full p-3 bg-white/20 rounded-xl text-white"
              />
            </div>
            <div>
              <label className="block text-white mb-1">ID Back</label>
              <input
                type="file"
                onChange={(e) => setIdBack(e.target.files[0])}
                required
                className="w-full p-3 bg-white/20 rounded-xl text-white"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>

          {/* User-friendly message with icon */}
          {message.text && (
            <div
              className={`flex items-center mt-4 text-white p-3 rounded-xl ${
                message.type === 'success' ? 'bg-green-600' : 'bg-red-500'
              }`}
            >
              {message.type === 'success' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <span className="font-medium">{message.text}</span>
            </div>
          )}
        </form>

        <p className="mt-4 text-center text-white">
          Already have an account? <a href="/login" className="text-purple-300 underline">Login</a>
        </p>
      </div>
    </div>
  );
}
