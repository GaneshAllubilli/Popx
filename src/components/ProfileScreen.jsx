import React, { useRef, useState } from 'react';
import { Camera, LogOut } from 'lucide-react';
import defaultAvatar from '../assets/marry_doe.png';

// This is the Home / Profile / Account Settings page
export default function ProfileScreen({ user, onLogout }) {
  // Use state to hold the profile avatar image source (defaults to Marry Doe portrait)
  const [avatar, setAvatar] = useState(defaultAvatar);
  
  // Use React ref to click the hidden file input element programmatically
  const fileInputRef = useRef(null);

  // Click handler for the camera icon button
  const handleCameraClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Open system file dialog
    }
  };

  // Run this function when the user selects a new image file
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (selectedFile) {
      // FileReader is a standard browser utility to read local files
      const fileReader = new FileReader();
      
      // Define what happens after reading completes
      fileReader.onloadend = () => {
        setAvatar(fileReader.result); // result is a local data URI string
      };
      
      // Start reading the file as a data URL (base64 string)
      fileReader.readAsDataURL(selectedFile);
    }
  };

  return (
    <div className="flex flex-col h-full w-[350px] bg-white rounded-3xl min-h-[640px] text-left relative overflow-hidden">
      
      {/* 1. Header Toolbar */}
      <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-20">
        <h2 className="text-lg font-bold text-slate-800 m-0">
          Account Settings
        </h2>
        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          title="Log Out"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>

      {/* 2. User Info Card (Avatar + Name & Email) */}
      <div className="p-5 flex items-center gap-5">
        
        {/* Profile Picture with Camera Icon */}
        <div className="relative w-20 h-20 flex-shrink-0">
          <img
            src={avatar}
            alt={user.fullName || "User Profile"}
            className="w-20 h-20 rounded-full object-cover border border-slate-100 shadow-sm"
          />
          {/* Camera Edit Badge Icon */}
          <button
            onClick={handleCameraClick}
            className="absolute bottom-0 right-0 bg-brand-purple hover:bg-brand-purple-hover text-white p-1.5 rounded-full shadow-md transition-all active:scale-95 cursor-pointer border border-white"
            title="Upload Profile Picture"
          >
            <Camera size={12} className="stroke-[2.5]" />
          </button>
          
          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </div>

        {/* User Text Details */}
        <div className="flex-grow min-w-0">
          <h3 className="text-lg font-bold text-slate-900 truncate leading-tight">
            {user.fullName || "Marry Doe"}
          </h3>
          <p className="text-slate-500 text-xs truncate mt-0.5 font-medium">
            {user.email || "Marry@Gmail.Com"}
          </p>
        </div>
      </div>

      {/* 3. Biography Paragraph */}
      <div className="px-5 pb-5">
        <p className="text-slate-600 text-[13px] leading-[1.4] font-medium font-sans">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      {/* Dashed Line separator */}
      <div className="px-5">
        <div className="border-t border-dashed border-slate-200"></div>
      </div>

      {/* 4. Details / Stats Box */}
      <div className="flex-grow bg-[#F7F8FA] my-4 mx-5 rounded-xl border border-slate-100 flex flex-col justify-center items-center p-6 text-center text-xs text-slate-400">
        <p className="font-semibold text-slate-500 mb-1">PopX Profile Active</p>
        <div className="space-y-1.5 mt-2 text-slate-400 text-left w-full max-w-[200px] mx-auto font-medium">
          {user.phone && (
            <p className="text-[11px]">
              <span className="font-semibold text-slate-500">Phone:</span> {user.phone}
            </p>
          )}
          {user.company && (
            <p className="text-[11px]">
              <span className="font-semibold text-slate-500">Company:</span> {user.company}
            </p>
          )}
          <p className="text-[11px]">
            <span className="font-semibold text-slate-500">Agency:</span> {user.isAgency ? 'Yes' : 'No'}
          </p>
        </div>
      </div>

      {/* Bottom Dashed separator */}
      <div className="px-5 mb-6">
        <div className="border-t border-dashed border-slate-200"></div>
      </div>
    </div>
  );
}
