
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeftIcon } from '../components/icons';

const SignUpScreen: React.FC = () => {
  const navigate = useNavigate();

  const handleSignUp = () => {
    // In a real app, you'd handle registration logic here
    navigate('/app/home');
  };

  return (
    <div className="flex flex-col h-full p-6 bg-white">
      <header className="flex-shrink-0">
          <button onClick={() => navigate('/')} className="p-2 -ml-2">
            <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
          </button>
      </header>

      <div className="flex-grow flex flex-col justify-center">
          <div className="text-left mb-10">
            <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
            <p className="text-gray-500 mt-1">Let's get you started!</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-600">Full Name</label>
              <input
                type="text"
                placeholder="Priya Sharma"
                className="mt-1 w-full p-4 bg-gray-100 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Email</label>
              <input
                type="email"
                placeholder="priya@example.com"
                className="mt-1 w-full p-4 bg-gray-100 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="mt-1 w-full p-4 bg-gray-100 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <button
            onClick={handleSignUp}
            className="w-full mt-10 bg-blue-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-blue-500/50 hover:bg-blue-700 transition"
          >
            Create Account
          </button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-600 hover:underline">
              Sign In
            </Link>
          </p>
      </div>
    </div>
  );
};

export default SignUpScreen;
