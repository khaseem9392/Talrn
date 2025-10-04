import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Join() {
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e)=> setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password || !form.confirm) return setError('All fields are required');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    if (form.password !== form.confirm) return setError('Passwords do not match');

    try{
      setLoading(true);
      await axios.post(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/send-otp`, { email: form.email });
      navigate('/verify', { state: { email: form.email, name: form.name }});
    }catch(err){
      console.error(err);
      setError('Failed to send OTP. Check backend.');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Create your account</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full name" className="border p-2 w-full mb-2" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" className="border p-2 w-full mb-2" value={form.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" className="border p-2 w-full mb-2" value={form.password} onChange={handleChange} />
        <input type="password" name="confirm" placeholder="Confirm password" className="border p-2 w-full mb-2" value={form.confirm} onChange={handleChange} />
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded">{loading ? 'Sending...' : 'Register & Send OTP'}</button>
      </form>
    </div>
  );
}
