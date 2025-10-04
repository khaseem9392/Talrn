import { useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Verify() {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const handleVerify = async ()=>{
    setError('');
    if (!otp) return setError('Enter OTP');
    try{
      const res = await axios.post(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/verify-otp`, { email, otp });
      if (res.data.success) {
        navigate('/success');
      } else {
        setError(res.data.message || 'Invalid OTP');
      }
    }catch(err){
      console.error(err);
      setError('Verification failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Verify your email</h2>
      <p className="text-gray-700 mb-2">We sent an OTP to <strong>{email}</strong></p>
      <input value={otp} onChange={(e)=>setOtp(e.target.value)} className="border p-2 w-full mb-2" placeholder="Enter OTP" />
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <button onClick={handleVerify} className="w-full bg-green-600 text-white py-2 rounded">Verify & Complete</button>
    </div>
  );
}
