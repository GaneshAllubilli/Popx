import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import SigninScreen from './components/SigninScreen';
import SignupScreen from './components/SignupScreen';
import ProfileScreen from './components/ProfileScreen';

// 1. Initial default user information for demonstration (Marry Doe)
const INITIAL_USER = {
  fullName: 'Marry Doe',
  email: 'marry@gmail.com',
  phone: '9876543210',
  password: 'password',
  company: 'PopX Pvt Ltd',
  isAgency: false
};

export default function App() {
  // 2. React States
  // screen can be: 'welcome', 'login', 'signup', or 'profile'
  const [screen, setScreen] = useState('welcome');
  
  // Storing registered user credentials in state (starts with Marry Doe)
  const [registeredUser, setRegisteredUser] = useState(INITIAL_USER);
  
  // Track if a user is currently logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 3. Navigation and form submit functions
  const handleRegister = (newUserData) => {
    // Save the new user details
    setRegisteredUser(newUserData);
    // Log them in immediately
    setIsLoggedIn(true);
    // Go to profile screen
    setScreen('profile');
  };

  const handleLogin = () => {
    // Log the user in
    setIsLoggedIn(true);
    // Go to profile screen
    setScreen('profile');
  };

  const handleLogout = () => {
    // Clear logged-in state
    setIsLoggedIn(false);
    // Return to landing page
    setScreen('welcome');
  };

  // 4. Helper function to choose which screen component to display
  const renderCurrentScreen = () => {
    if (screen === 'login') {
      return (
        <SigninScreen
          onNavigate={setScreen}
          onLogin={handleLogin}
          registeredUser={registeredUser}
        />
      );
    }
    
    if (screen === 'signup') {
      return (
        <SignupScreen 
          onNavigate={setScreen} 
          onRegister={handleRegister} 
        />
      );
    }
    
    if (screen === 'profile') {
      return (
        <ProfileScreen
          user={registeredUser}
          onLogout={handleLogout}
        />
      );
    }
    
    // Default screen is Welcome / Splash screen
    return <WelcomeScreen onNavigate={setScreen} />;
  };

  return (
    <div className="min-h-screen  w-full flex items-center justify-center p-0 sm:p-6 md:p-12 font-sans antialiased text-slate-800">
      {/* Mobile Card Layout */}
      <div className="w-full sm:max-w-[400px] sm:min-h-[640px] bg-white sm:rounded-3xl sm:shadow-[0_12px_40px_rgba(0,0,0,0.06)] sm:border sm:border-slate-100 flex flex-col justify-between overflow-hidden relative">
        <div className="flex-grow bg-[#F7F8FA] overflow-hidden relative">
          {renderCurrentScreen()}
        </div>
      </div>
    </div>
  );
}
