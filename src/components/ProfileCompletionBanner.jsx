import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileCompletionBanner = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-r-lg shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-yellow-500 mr-3" />
          <p className="text-sm text-yellow-700">
            <span className="font-bold">Complete your profile</span> to get the most out of Civix. Add your name, email, and location to start reporting issues and engaging with your community.
          </p>
        </div>
        <button
          onClick={() => navigate('/profile-setup')}
          className="ml-4 px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 text-sm font-medium rounded-md transition-colors duration-200 whitespace-nowrap"
        >
          Complete Profile
        </button>
      </div>
    </div>
  );
};

export default ProfileCompletionBanner;
