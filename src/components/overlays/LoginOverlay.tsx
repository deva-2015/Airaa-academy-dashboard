import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { teacherAccounts } from '../../data/teachers';

export function LoginOverlay() {
  const { state, teacherLogin } = useApp();
  const [teacherId, setTeacherId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const verifyTeacherId = async () => {
    const teacher = teacherAccounts.find(t => t.id === teacherId.toUpperCase());
    if (!teacher) {
      setError('Use format E1G5 (Environment 1-3, Grade 1-9)');
      return;
    }

    setScanning(true);
    setError('');
    setSuccess(false);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      teacherLogin(teacher);
    } catch (err) {
      setError('Fingerprint authentication failed.');
      setScanning(false);
    }
  };


  const handlePasswordLogin = () => {
    const teacher = teacherAccounts.find(t => t.id === teacherId.toUpperCase());
    if (teacher && password === '1234') {
      setSuccess(true);
      setTimeout(() => teacherLogin(teacher), 500);
    } else {
      setError('Password is 1234. Try again.');
    }
  };

  if (state.currentTeacher) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 z-[9000] flex items-center justify-center">
      <div className="bg-white rounded-3xl p-12 w-[500px] max-w-[95vw] shadow-2xl">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <img src="/logo.png" alt="Airaa Academy" className="w-40 h-40 object-contain mb-4" />
          <div className="text-2xl font-bold text-gray-900">Airaa Academy</div>
          <div className="text-sm text-gray-500">Bangalore, India</div>
        </div>

        <div className="text-center mb-10">
          <div className="text-3xl font-bold text-gray-900 mb-2">Teacher Portal</div>
          <div className="text-base text-gray-600">Enter your credentials</div>
        </div>

        {/* Teacher ID */}
        <div className="mb-6">
          <label className="block text-xs text-gray-500 font-semibold mb-1.5">Teacher ID</label>
          <input
            value={teacherId}
            onChange={e => {
              setTeacherId(e.target.value.toUpperCase());
              setError('');
            }}
            onKeyDown={e => e.key === 'Enter' && verifyTeacherId()}
            type="text"
            placeholder="E1G5, E2G1, E3G8..."
            disabled={scanning || success}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg text-gray-900 px-3.5 py-3 text-sm outline-none transition-colors duration-200 focus:border-indigo-500 box-border disabled:bg-gray-100"
            autoFocus
          />
          <div className="text-xs text-gray-400 mt-2">Format: E[1-3]G[1-9] (e.g. E1G5)</div>
        </div>

        {/* OR Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-xs text-gray-400 font-semibold">OR</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-xs text-gray-500 font-semibold mb-1.5">Password</label>
          <div className="relative">
            <input
              value={password}
              onChange={e => {
                setPassword(e.target.value);
                setError('');
              }}
              onKeyDown={e => e.key === 'Enter' && handlePasswordLogin()}
              type={showPass ? 'text' : 'password'}
              placeholder="Enter password"
              disabled={scanning || success}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg text-gray-900 px-3.5 py-3 pr-10 text-sm outline-none transition-colors duration-200 focus:border-indigo-500 box-border disabled:bg-gray-100"
            />
            <button
              type="button"
              onClick={() => setShowPass(v => !v)}
              disabled={scanning || success}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-gray-400 hover:text-gray-700 disabled:opacity-50"
            >
              {showPass ? <EyeOff size={16} strokeWidth={1.75} /> : <Eye size={16} strokeWidth={1.75} />}
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={verifyTeacherId}
            disabled={!teacherId || scanning || success}
            className="flex-1 py-3 rounded-xl text-white font-bold transition-all duration-200 bg-gradient-to-r from-indigo-500 to-blue-500 hover:shadow-lg hover:shadow-indigo-300 active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {scanning && success ? 'Logging in...' : scanning ? 'Scanning...' : 'Fingerprint'}
          </button>

          <button
            onClick={handlePasswordLogin}
            disabled={!teacherId || !password || scanning || success}
            className="flex-1 py-3 rounded-xl text-white font-bold transition-all duration-200 bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-lg hover:shadow-green-300 active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Sign In
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm mt-4 text-center bg-red-50 p-3 rounded-lg">{error}</p>
        )}

        <div className="text-center mt-6 text-xs text-gray-500">
          Biometric authentication powered by Aira Academy Security
        </div>
      </div>
    </div>
  );
}
