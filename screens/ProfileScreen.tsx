import React from 'react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon } from '../components/icons';

const ProfileInfoRow: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="py-3">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-semibold text-gray-800">{value}</p>
  </div>
);

const ProfileScreen: React.FC = () => {
  const { userName, age, city, address, phone, email } = useUser();
  const navigate = useNavigate();

  const handleSignOut = () => {
    // In a real app, you'd clear tokens and state
    navigate('/', { replace: true });
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
       <header className="flex items-center p-4 bg-white border-b border-gray-200 sticky top-0 z-10">
          <button onClick={() => navigate(-1)} className="mr-4">
              <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">My Profile</h1>
      </header>
      
      <div className="flex-grow overflow-y-auto p-4">
        <div className="text-center mb-8">
          <img 
            src={`https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200`}
            alt="Profile Picture"
            className="w-28 h-28 rounded-full object-cover mx-auto mb-4 ring-4 ring-blue-200"
          />
          <h1 className="text-2xl font-bold text-gray-800">{userName}</h1>
          <p className="text-gray-500">{email}</p>
          <button className="mt-4 bg-blue-100 text-blue-700 font-bold py-2 px-6 rounded-lg">
            Edit Profile
          </button>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm divide-y divide-gray-100">
          <ProfileInfoRow label="Age" value={age} />
          <ProfileInfoRow label="City" value={city} />
          <ProfileInfoRow label="Address" value={address} />
          <ProfileInfoRow label="Mobile Number" value={phone} />
          <ProfileInfoRow label="Email" value={email} />
        </div>

        <div className="mt-6">
          <button 
            onClick={handleSignOut}
            className="w-full text-left p-4 bg-white rounded-xl shadow-sm text-red-600 font-semibold">
              Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;