import { useState } from 'react';
import { Fingerprint, Loader, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { teacherAccounts } from '../../data/teachers';

export function LoginOverlay() {
  const { state, teacherLogin } = useApp();
  const [step, setStep] = useState<'id' | 'fingerprint'>('id');
  const [teacherId, setTeacherId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showPasswordFallback, setShowPasswordFallback] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const verifyTeacherId = () => {
    const teacher = teacherAccounts.find(t => t.id === teacherId.toUpperCase());
    if (teacher) {
      setStep('fingerprint');
      setError('');
    } else {
      setError('Use format E1G5 (Environment 1-3, Grade 1-9)');
    }
  };

  const simulateFingerprint = async () => {
    setScanning(true);
    setError('');
    setSuccess(false);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const teacher = teacherAccounts.find(t => t.id === teacherId.toUpperCase());

      if (teacher) {
        setSuccess(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        teacherLogin(teacher);
      } else {
        setError('Fingerprint verification failed.');
        setScanning(false);
      }
    } catch (err) {
      setError('Fingerprint authentication failed. Please try again.');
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
          <div className="text-base text-gray-600">
            {step === 'id' ? 'Enter your Teacher ID' : 'Verify with fingerprint'}
          </div>
        </div>

        {/* Step 1: ID Verification */}
        {step === 'id' ? (
          <div className="mb-8">
            <div className="mb-4">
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
                className="w-full bg-gray-50 border border-gray-200 rounded-lg text-gray-900 px-3.5 py-3 text-sm outline-none transition-colors duration-200 focus:border-indigo-500 box-border"
                autoFocus
              />
              <div className="text-xs text-gray-400 mt-2">Format: E[1-3]G[1-9] (e.g. E1G5)</div>
            </div>

            <button
              onClick={verifyTeacherId}
              disabled={!teacherId}
              className="w-full py-4 rounded-xl text-white font-bold text-lg transition-all duration-200 bg-gradient-to-r from-indigo-500 to-blue-500 hover:shadow-lg hover:shadow-indigo-300 active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Or Verify with Fingerprint
            </button>
          </div>
        ) : (
          /* Step 2: Fingerprint/Password */
          <>
            {!showPasswordFallback ? (
              <div
                onClick={!scanning && !success ? simulateFingerprint : undefined}
                className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                  scanning
                    ? 'bg-gradient-to-br from-indigo-500 to-blue-500 shadow-lg shadow-indigo-400 cursor-wait'
                    : success
                    ? 'bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-400'
                    : 'bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-lg cursor-pointer'
                }`}
              >
                {scanning && <Loader size={48} className="text-white animate-spin" strokeWidth={1.5} />}
                {success && <span className="text-4xl select-none">✓</span>}
                {!scanning && !success && <Fingerprint size={56} className="text-gray-700" strokeWidth={1.5} />}
              </div>
            ) : (
              /* Password Fallback */
              <div className="mb-8">
                <div className="mb-4">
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
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg text-gray-900 px-3.5 py-3 pr-20 text-sm outline-none transition-colors duration-200 focus:border-indigo-500 box-border"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-gray-400 hover:text-gray-700"
                    >
                      {showPass ? <EyeOff size={16} strokeWidth={1.75} /> : <Eye size={16} strokeWidth={1.75} />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Button */}
            <button
              onClick={showPasswordFallback ? handlePasswordLogin : simulateFingerprint}
              disabled={scanning || success}
              className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all duration-200 ${
                scanning || success
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-indigo-500 to-blue-500 hover:shadow-lg hover:shadow-indigo-300 active:scale-95'
              }`}
            >
              {success ? 'Logging in...' : scanning ? 'Scanning...' : showPasswordFallback ? 'Sign In' : 'Start Fingerprint Scan'}
            </button>

            {/* Toggle Password Option */}
            <button
              type="button"
              onClick={() => {
                setShowPasswordFallback(!showPasswordFallback);
                setError('');
                setPassword('');
              }}
              className="w-full mt-3 py-2 text-sm text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
            >
              {showPasswordFallback ? '← Back to Fingerprint' : 'Enter Password'}
            </button>

            {/* Back to ID Button */}
            <button
              type="button"
              onClick={() => {
                setStep('id');
                setError('');
                setScanning(false);
              }}
              className="w-full mt-2 py-2 text-sm text-gray-600 hover:text-gray-700 font-semibold transition-colors"
            >
              ← Change Teacher ID
            </button>
          </>
        )}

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
