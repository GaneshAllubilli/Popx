import React from 'react';

// This is the splash / landing screen of the app
export default function WelcomeScreen({ onNavigate }) {
  return (
    <div className="flex flex-col justify-end h-full w-[350px] px-6 pb-12 bg-white rounded-3xl min-h-[640px]">
      
      {/* Title & Description Text */}
      <div className="text-left mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          Welcome to PopX
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>
      
      {/* Navigation Buttons */}
      <div className="space-y-3.5">
        {/* Go to Signup Page */}
        <button
          onClick={() => onNavigate('signup')}
          className="w-full py-3.5 px-4 bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-semibold rounded-lg shadow-sm active:scale-[0.99] transition-all cursor-pointer text-center"
        >
          Create Account
        </button>
        
        {/* Go to Login Page */}
        <button
          onClick={() => onNavigate('login')}
          className="w-full py-3.5 px-4 bg-brand-lavender-bg hover:bg-brand-lavender text-brand-purple text-sm font-semibold rounded-lg active:scale-[0.99] transition-all cursor-pointer text-center"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
