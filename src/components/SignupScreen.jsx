import React, { useState } from 'react';

// This is the registration / account creation page
export default function SignupScreen({ onNavigate, onRegister }) {
  // 1. Separate state variables for form inputs
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [isAgency, setIsAgency] = useState(''); // Stores string value: 'yes' or 'no'
  const [error, setError] = useState('');

  // 2. Handle form submission event
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    setError('');

    // Basic validation check
    if (!fullName || !phone || !email || !password || !isAgency) {
      setError('Please fill in all required fields');
      return;
    }

    // Prepare the new user object
    const newUser = {
      fullName,
      phone,
      email,
      password,
      company,
      isAgency: isAgency === 'yes' // Convert string 'yes'/'no' to boolean
    };

    // Trigger parent callback to register the user
    onRegister(newUser);
  };

  return (
    <div className="flex flex-col h-full w-[350px] px-5 py-6 bg-[#F7F8FA] rounded-3xl min-h-[640px] text-left justify-between overflow-y-auto max-h-[720px]">
      <div>
        {/* Page Title */}
        <div className="mb-6 mt-2">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-9 mb-2">
            Create your<br />PopX account
          </h1>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name Input */}
          <div className="popx-input-container">
            <input
              id="fullName"
              type="text"
              placeholder="Enter full name"
              className="popx-input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <label htmlFor="fullName" className="popx-label">
              Full Name<span className="text-brand-purple">*</span>
            </label>
          </div>

          {/* Phone Number Input */}
          <div className="popx-input-container">
            <input
              id="phone"
              type="tel"
              placeholder="Enter phone number"
              className="popx-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <label htmlFor="phone" className="popx-label">
              Phone number<span className="text-brand-purple">*</span>
            </label>
          </div>

          {/* Email Input */}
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
              Email address<span className="text-brand-purple">*</span>
            </label>
          </div>

          {/* Password Input */}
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
              Password <span className="text-brand-purple">*</span>
            </label>
          </div>

          {/* Company Name Input */}
          <div className="popx-input-container">
            <input
              id="company"
              type="text"
              placeholder="Enter company name"
              className="popx-input"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            <label htmlFor="company" className="popx-label">
              Company name
            </label>
          </div>

          {/* Agency Radio Selectors */}
          <div className="space-y-2 mb-6">
            <label className="text-slate-800 text-sm font-medium block">
              Are you an Agency?<span className="text-brand-purple">*</span>
            </label>
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2 text-sm text-slate-800 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={isAgency === 'yes'}
                  onChange={(e) => setIsAgency(e.target.value)}
                  className="popx-radio"
                  required
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center space-x-2 text-sm text-slate-800 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={isAgency === 'no'}
                  onChange={(e) => setIsAgency(e.target.value)}
                  className="popx-radio"
                />
                <span>No</span>
              </label>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-xs font-semibold mb-2">
              {error}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-4 bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-semibold rounded-lg shadow-sm active:scale-[0.99] transition-all cursor-pointer text-center"
          >
            Create Account
          </button>
        </form>
      </div>

      {/* Redirect back to Login Page */}
      <div className="text-center mt-6">
        <p className="text-slate-600 text-xs">
          Already have an account?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-brand-purple font-semibold hover:underline cursor-pointer"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
