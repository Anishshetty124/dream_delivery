import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const Register = () => {
  const [formData, setFormData] = useState({ dreamerName: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const validatePassword = (password) => {
    if (password.length < 8) return 'Password must be at least 8 characters long.';
    if (!/\d/.test(password)) return 'Password must contain a number.';
    if (!/[a-zA-Z]/.test(password)) return 'Password must contain a letter.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { dreamerName, email, password, confirmPassword } = formData;
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }
    try {
      await axios.post('/api/auth/register', { dreamerName, email, password });
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-900">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="text-3xl font-bold text-white tracking-wider mb-8 block">
            Dream<span className="text-purple-400">Stream</span>
          </Link>
          <h2 className="text-3xl font-bold text-white mb-2">Create Your Account</h2>
          <p className="text-slate-400 mb-8">Join us and start crafting your perfect dreams tonight.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-400 mb-2">Dreamer Name</label>
              <input type="text" name="dreamerName" onChange={handleChange} required className="w-full bg-slate-800 border border-slate-700 text-white rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
            </div>
            <div>
              <label className="block text-slate-400 mb-2">Email</label>
              <input type="email" name="email" onChange={handleChange} required className="w-full bg-slate-800 border border-slate-700 text-white rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
            </div>
            <div className="relative">
              <label className="block text-slate-400 mb-2">Password</label>
              <input type={showPassword ? 'text' : 'password'} name="password" onChange={handleChange} required className="w-full bg-slate-800 border border-slate-700 text-white rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 top-7 pr-3 flex items-center text-slate-400">{showPassword ? <FiEyeOff /> : <FiEye />}</button>
            </div>
            <div className="relative">
              <label className="block text-slate-400 mb-2">Confirm Password</label>
              <input type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" onChange={handleChange} required className="w-full bg-slate-800 border border-slate-700 text-white rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 top-7 pr-3 flex items-center text-slate-400">{showConfirmPassword ? <FiEyeOff /> : <FiEye />}</button>
            </div>
            
            {error && <p className="text-red-500 text-sm">{error}</p>}
            
            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-md hover:opacity-90 transition-opacity">
              Create Account
            </button>
          </form>
          <div className="mt-6 text-center text-slate-400"><p>Already a dreamer? <Link to="/login" className="font-semibold text-purple-400 hover:text-purple-300">Log in</Link></p></div>
        </div>
      </div>
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-12">
        <div className="text-center"><h1 className="text-4xl font-bold text-white leading-tight">Unlock a universe of possibilities, one dream at a time.</h1><p className="text-slate-400 mt-4">- DreamStream</p></div>
      </div>
    </div>
  );
};

export default Register;