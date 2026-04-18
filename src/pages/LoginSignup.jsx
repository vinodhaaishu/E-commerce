import React, { useState } from 'react';
import './CSS/LoginSignup.css';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

const LoginSignup = () => {
  const [mode, setMode] = useState('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (mode === 'signup' && !agreed) {
      setError('Please agree to the Terms of Use and Privacy Policy.');
      return;
    }

    setLoading(true);

    if (mode === 'signup') {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      if (signUpError) {
        setError(signUpError.message);
      } else {
        navigate('/');
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        setError(signInError.message);
      } else {
        navigate('/');
      }
    }

    setLoading(false);
  };

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{mode === 'signup' ? 'Sign Up' : 'Login'}</h1>
        <div className="loginsignup-fields">
          {mode === 'signup' && (
            <input
              type="text"
              placeholder='Full Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder='Email Address'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="loginsignup-error">{error}</p>}
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Please wait...' : 'Continue'}
        </button>
        {mode === 'signup' ? (
          <p className="loginsignup-login">
            Already have an account?{' '}
            <span onClick={() => { setMode('login'); setError(''); }}>Login here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Don't have an account?{' '}
            <span onClick={() => { setMode('signup'); setError(''); }}>Sign up here</span>
          </p>
        )}
        {mode === 'signup' && (
          <div className="loginsignup-agree">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <p>By continuing, I agree to the Terms of Use and Privacy Policy.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginSignup;
