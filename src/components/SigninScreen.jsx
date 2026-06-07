import React, { useState } from 'react';

// This is the Login / Sign-in page of the application
export default function SigninScreen({ onNavigate, onLogin, registeredUser }) {
  // Local state to store user input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 1. Simple validation: check if inputs are empty
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    // 2. Validate inputs against the registered user
    const emailMatches = email.toLowerCase() === registeredUser.email.toLowerCase();
    const passwordMatches = password === registeredUser.password;

    if (emailMatches && passwordMatches) {
      // Login successful! Trigger onLogin callback
      onLogin();
    } else {
      // Show error message
      setError('Invalid email address or password.');
    }
  };

  return (
    <div className="flex flex-col h-full w-[350px] px-5 py-8 bg-[#F7F8FA] rounded-3xl min-h-[640px] text-left justify-between">
      <div>
        {/* Title Section */}
        <div className="mb-8 mt-4">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-9 mb-2">
            Signin to your<br />PopX account
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-8">
          {/* Email Outlined Input */}
          <div className="popx-input-container">
            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              className="popx-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="email" className="popx-label">
              Email Address
            </label>
          </div>

          {/* Password Outlined Input */}
          <div className="popx-input-container">
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              className="popx-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label htmlFor="password" className="popx-label">
              Password
            </label>
          </div>

          {/* Error Message Alert */}
          {error && (
            <p className="text-red-500 text-xs font-semibold mb-4">
              {error}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-4 bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-semibold rounded-lg shadow-sm active:scale-[0.99] transition-all cursor-pointer text-center"
          >
            Login
          </button>
        </form>
      </div>

      {/* Redirect Link to Register page */}
      <div className="text-center mt-6">
        <p className="text-slate-600 text-xs">
          New user?{' '}
          <button
            onClick={() => onNavigate('signup')}
            className="text-brand-purple font-semibold hover:underline cursor-pointer"
          >
            Signup
          </button>
        </p>
      </div>
    </div>
  );
}
