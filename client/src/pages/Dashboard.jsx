import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiStar, FiEdit, FiSave, FiEye, FiZap, FiCheckCircle } from 'react-icons/fi';
import DreamReportModal from '../components/DreamReportModal.jsx';

const DreamLogCard = ({ dream, onUpdate, onViewReport }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [journal, setJournal] = useState(dream.journal || '');
  const [rating, setRating] = useState(dream.rating || 0);

  const handleSave = () => {
    onUpdate(dream._id, { rating, journal });
    setIsEditing(false);
  };

  const getStatusIndicator = (status) => {
    switch (status) {
      case 'Scheduled': return <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-500/20 text-blue-300">Scheduled</span>;
      case 'Processing': return <span className="text-xs font-semibold px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-300 animate-pulse">Processing...</span>;
      case 'Delivered': return <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-500/20 text-green-300">Delivered</span>;
      default: return null;
    }
  };

  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-white/5 p-6 rounded-xl border border-white/10">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-white text-lg">{dream.theme}</h3>
          <p className="text-xs text-slate-400">Requested: {new Date(dream.createdAt).toLocaleDateString()}</p>
        </div>
        {getStatusIndicator(dream.status)}
      </div>
      {dream.status === 'Delivered' && (
        <>
          <button onClick={() => onViewReport(dream)} className="flex items-center gap-2 text-sm bg-purple-600 px-4 py-2 mt-4 rounded-md hover:bg-purple-500 w-full justify-center"><FiEye/> View Dream Report</button>
          {isEditing ? (
            <div className="mt-4 space-y-4">
              <label className="text-sm text-slate-400">Rate this dream</label>
              <div className="flex items-center gap-1">{[...Array(5)].map((_, i) => <FiStar key={i} onClick={() => setRating(i + 1)} className={`cursor-pointer ${i < rating ? 'text-yellow-400 fill-current' : 'text-slate-500'}`} />)}</div>
              <label className="text-sm text-slate-400">Journal Entry</label>
              <textarea value={journal} onChange={(e) => setJournal(e.target.value)} rows="3" className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-md p-2"/>
              <button onClick={handleSave} className="flex items-center gap-2 text-sm bg-slate-700 px-3 py-1 rounded-md hover:bg-slate-600"><FiSave/> Save Journal</button>
            </div>
          ) : (
            <div className="mt-4">
              {dream.rating > 0 && <div className="flex items-center gap-1 text-yellow-400 mb-2">{[...Array(dream.rating)].map((_, i) => <FiStar key={i} className="fill-current" />)}</div>}
              {dream.journal && <p className="text-slate-300 text-sm whitespace-pre-wrap font-light italic">"{dream.journal}"</p>}
              <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm text-slate-400 mt-4 hover:text-white"><FiEdit/> Add Journal/Rating</button>
            </div>
          )}
        </>
      )}
    </motion.div>
  );
};

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [dreams, setDreams] = useState([]);
  const [dreamData, setDreamData] = useState({ theme: '', details: '' });
  const [message, setMessage] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);

  const getAuthHeaders = () => ({ headers: { 'x-auth-token': localStorage.getItem('token') } });

  const fetchDreams = useCallback(async () => {
    try {
      const res = await axios.get('/api/dream-requests', getAuthHeaders());
      setDreams(res.data);
    } catch (err) { console.error('Could not fetch dreams'); }
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await axios.get('/api/auth/user', getAuthHeaders());
        setUser(res.data);
      } catch (err) { console.error('Could not fetch user data'); }
    };
    fetchUserData();
    fetchDreams();
    const interval = setInterval(fetchDreams, 5000);
    return () => clearInterval(interval);
  }, [fetchDreams]);
  
  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.post('/api/dream-requests', dreamData, getAuthHeaders());
        setMessage(`Your new dream has been scheduled!`);
        setDreamData({ theme: '', details: '' });
        fetchDreams();
        setTimeout(() => setMessage(''), 3000);
    } catch(err) { setMessage('Could not schedule your dream.'); }
  }

  const handleUpdateDream = async (id, updatedData) => {
    try {
        await axios.put(`/api/dream-requests/${id}`, updatedData, getAuthHeaders());
        fetchDreams();
    } catch(err) { console.error("Failed to update dream"); }
  }

  const dreamStats = useMemo(() => {
    const delivered = dreams.filter(d => d.status === 'Delivered');
    const avgClarity = delivered.length > 0 ? Math.round(delivered.reduce((acc, d) => acc + (d.dreamReport?.clarityScore || 0), 0) / delivered.length) : 0;
    return {
      total: dreams.length,
      delivered: delivered.length,
      avgClarity: avgClarity
    };
  }, [dreams]);

  return (
    <>
      <div className="min-h-screen bg-slate-900 text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold">Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">{user?.dreamerName}</span>.</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center"><p className="text-4xl font-bold">{dreamStats.total}</p><p className="text-sm text-slate-400">Total Dreams</p></div>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center"><p className="text-4xl font-bold">{dreamStats.delivered}</p><p className="text-sm text-slate-400">Dreams Delivered</p></div>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center"><p className="text-4xl font-bold">{dreamStats.avgClarity}%</p><p className="text-sm text-slate-400">Average Clarity</p></div>
          </div>
          
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
                <h2 className="text-2xl font-bold mb-6">Request a New Dream</h2>
                <form onSubmit={handleRequestSubmit} className="space-y-4">
                    <input type="text" name="theme" value={dreamData.theme} onChange={(e) => setDreamData({...dreamData, theme: e.target.value})} placeholder="Theme or Title" required className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3"/>
                    <textarea name="details" value={dreamData.details} onChange={(e) => setDreamData({...dreamData, details: e.target.value})} rows="4" placeholder="Details & Elements..." required className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3"/>
                    <button type="submit" className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-md"><FiSend />Schedule My Dream</button>
                    {message && <p className="text-center text-green-400 text-sm mt-2">{message}</p>}
                </form>
              </div>
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-6">Your Dream Log</h2>
                <div className="space-y-4">
                  <AnimatePresence>
                    {dreams.length > 0 ? (
                      dreams.map(dream => <DreamLogCard key={dream._id} dream={dream} onUpdate={handleUpdateDream} onViewReport={setSelectedReport} />)
                    ) : ( <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10"><p className="text-slate-400">Your dream history will appear here.</p></div> )}
                  </AnimatePresence>
                </div>
              </div>
          </div>
        </div>
      </div>
      <DreamReportModal dream={selectedReport} onClose={() => setSelectedReport(null)} />
    </>
  );
};
export default Dashboard;