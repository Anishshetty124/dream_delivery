import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(formData);
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed. Please check your credentials.');
    }
  };

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen w-full flex bg-slate-900">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400 mb-8">Enter your details to access your nightly journeys.</p>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-slate-400 mb-2">Email</label>
              <input type="email" name="email" onChange={handleChange} required className="w-full bg-slate-800 border border-slate-700 text-white rounded-md py-3 px-4"/>
            </div>
            <div className="relative mb-4">
              <label className="block text-slate-400 mb-2">Password</label>
              <input type={showPassword ? 'text' : 'password'} name="password" onChange={handleChange} required className="w-full bg-slate-800 border border-slate-700 text-white rounded-md py-3 px-4"/>
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 top-7 pr-3 flex items-center text-slate-400">{showPassword ? <FiEyeOff /> : <FiEye />}</button>
            </div>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-md">Login</button>
          </form>
          <div className="mt-8 text-center text-slate-400"><p>Don't have an account? <Link to="/register" className="font-semibold text-purple-400">Sign up</Link></p></div>
        </div>
      </div>
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-12">
        <div className="text-center"><h1 className="text-4xl font-bold text-white">"The future belongs to those who believe in the beauty of their dreams."</h1></div>
      </div>
    </div>
  );
};
export default Login;