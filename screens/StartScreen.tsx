
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PawPrintIcon } from '../components/icons';

const StartScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full justify-between p-8 bg-blue-50">
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <div className="inline-block p-4 bg-blue-600 text-white rounded-full mb-4">
          <PawPrintIcon className="w-16 h-16" />
        </div>
        <h1 className="text-5xl font-bold text-gray-800">PetNest</h1>
        <p className="text-gray-600 mt-2 text-lg">Your Pet's Happy Place</p>
      </div>

      <div className="space-y-4">
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-lg shadow-lg shadow-blue-500/40 hover:bg-blue-700 transition"
        >
          Sign In
        </button>
        <button
          onClick={() => navigate('/signup')}
          className="w-full bg-white text-blue-600 font-bold py-4 rounded-2xl text-lg border-2 border-blue-200 hover:bg-blue-100 transition"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
