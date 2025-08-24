import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('saurabh@gmail.com');
  const [password, setPassword] = useState('Saurabh@123');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try { 
      await login(email, password); 
      nav('/'); 
    } catch (e) { 
      setErr(e?.response?.data?.message || 'Login failed'); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center tracking-tight">Login</h2>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <input
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 
                       placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={e=>setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            type="password"
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 
                       placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={e=>setPassword(e.target.value)}
            placeholder="Password"
          />
          <span className='text-center'>Test Credentials: email: saurabh@gmail.com password:Saurabh@123( Click Login) </span>
          <span className='text-center text-xs'>Click <Link to="/register" className='text-lg text-blue-500'>Register</Link> to create new email and password to register </span>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg 
                       shadow-md transition duration-200"
          >
            Login
          </button>
        </form>
        {err && <p className="text-red-500 mt-3 text-center text-sm">{err}</p>}
        <p className="mt-6 text-sm text-slate-400 text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
