import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(email, password);
      nav('/');
    } catch (e) {
      setErr(e?.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg border bg-slate-900 text-white">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6 ">
          Create Account
        </h2>

        {/* Form */}
        <form onSubmit={submit} className="flex flex-col gap-4">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 
                       placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 
                       placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg 
                       hover:bg-indigo-700 shadow-md transition duration-200"
          >
            Create Account
          </button>
        </form>

        {/* Already have account */}
        <p className="mt-4 text-sm text-gray-600 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 font-medium hover:underline">
            Login
          </Link>
        </p>

        {/* Error */}
        {err && <p className="mt-4 text-center text-sm text-red-600 font-medium">{err}</p>}
      </div>
    </div>
  );
}
