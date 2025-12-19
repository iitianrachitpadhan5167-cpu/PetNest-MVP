
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PawPrintIcon } from '../components/icons';

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/app/home');
  };

  return (
    <div className="flex flex-col h-full justify-center p-8 bg-blue-50">
      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-blue-600 text-white rounded-full mb-4">
          <PawPrintIcon className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-bold text-gray-800">PetNest</h1>
        <p className="text-gray-500 mt-1">Your Pet's Happy Place</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            value="priya@example.com"
            readOnly
            className="mt-1 w-full p-4 bg-white border border-gray-300 rounded-2xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600">Password</label>
          <input
            type="password"
            value="********"
            readOnly
            className="mt-1 w-full p-4 bg-white border border-gray-300 rounded-2xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      
      <button
        onClick={handleLogin}
        className="w-full mt-10 bg-blue-600 text-white font-bold py-4 rounded-2xl text-lg shadow-lg shadow-blue-500/50 hover:bg-blue-700 transition-transform transform hover:scale-105"
      >
        Login
      </button>
    </div>
  );
};

export default LoginScreen;
