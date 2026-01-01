
import React, { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, TrashIcon, CalendarIcon } from '../components/icons';
import { MOCK_USER_BOOKINGS } from '../data';
import type { UserBooking } from '../types';

const ProfileInfoRow: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="py-3">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-semibold text-gray-800">{value}</p>
  </div>
);

const BookingCard: React.FC<{ booking: UserBooking; onAction: (id: number) => void; }> = ({ booking, onAction }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-start">
            <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 font-bold flex items-center justify-center mr-4 text-xl">
                {booking.doctorInitials}
            </div>
            <div className="flex-grow">
                <h4 className="font-bold text-gray-800">{booking.serviceName}</h4>
                <p className="text-sm text-gray-600">with {booking.doctorName}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{booking.date} at {booking.time}</span>
                </div>
            </div>
            {booking.status === 'completed' && <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">Completed</span>}
        </div>
        <div className="flex gap-3 mt-4">
            {booking.status === 'upcoming' ? (
                <>
                    <button className="flex-1 bg-gray-200 text-gray-800 font-semibold py-2 rounded-lg">Reschedule</button>
                    <button onClick={() => onAction(booking.id)} className="flex-1 bg-red-100 text-red-600 font-semibold py-2 rounded-lg">Cancel</button>
                </>
            ) : (
                <button onClick={() => onAction(booking.id)} className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-600 font-semibold py-2 rounded-lg">
                    <TrashIcon className="w-4 h-4" /> Delete from History
                </button>
            )}
        </div>
    </div>
);


const ProfileScreen: React.FC = () => {
  const { userName, age, city, address, phone, email } = useUser();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [bookings, setBookings] = useState<UserBooking[]>(MOCK_USER_BOOKINGS);

  const handleSignOut = () => {
    navigate('/', { replace: true });
  };
  
  const handleBookingAction = (id: number) => {
      setBookings(currentBookings => currentBookings.filter(b => b.id !== id));
  };
  
  const filteredBookings = useMemo(() => {
    return bookings.filter(b => b.status === activeTab);
  }, [bookings, activeTab]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
       <header className="flex items-center p-4 bg-white border-b border-gray-200 sticky top-0 z-10">
          <button onClick={() => navigate(-1)} className="mr-4">
              <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">My Profile</h1>
      </header>
      
      <div className="flex-grow overflow-y-auto p-4 space-y-6">
        <div className="text-center">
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

        <div>
            <h2 className="text-lg font-bold text-gray-800 mb-3">My Bookings</h2>
            <div className="bg-white p-1 rounded-xl shadow-sm flex gap-1">
                 <button 
                    onClick={() => setActiveTab('upcoming')}
                    className={`flex-1 font-bold py-2 rounded-lg text-sm ${activeTab === 'upcoming' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}>
                    Upcoming
                </button>
                <button 
                    onClick={() => setActiveTab('completed')}
                    className={`flex-1 font-bold py-2 rounded-lg text-sm ${activeTab === 'completed' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}>
                    Past
                </button>
            </div>
             <div className="mt-4 space-y-3">
                {filteredBookings.length > 0 ? (
                    filteredBookings.map(booking => (
                        <BookingCard key={booking.id} booking={booking} onAction={handleBookingAction} />
                    ))
                ) : (
                    <div className="text-center text-gray-500 pt-8">
                        <p>No {activeTab} bookings found.</p>
                    </div>
                )}
            </div>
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