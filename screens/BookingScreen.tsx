import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, ClockIcon } from '../components/icons';

const availableDates = ['Today', 'Tomorrow', 'Oct 24'];
const timeSlots = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'];

const BookingScreen: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { service } = location.state || {};

    const [selectedDate, setSelectedDate] = useState(availableDates[0]);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    if (!service) {
        return (
            <div className="p-6">
                <p>Service details not found. Please go back and try again.</p>
                <button onClick={() => navigate(-1)} className="text-blue-600 mt-4">Go Back</button>
            </div>
        );
    }
    
    const handleConfirmBooking = () => {
        if (!selectedTime) {
            alert("Please select a time slot.");
            return;
        }

        const bookingDetails = `on ${selectedDate} at ${selectedTime}`;
        const item = { ...service, bookingDetails: bookingDetails };
        
        navigate('/app/order-summary', { state: { item, type: 'service' } });
    }

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b border-gray-200">
                <button onClick={() => navigate(-1)} className="mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Book Appointment</h1>
            </header>

            <div className="flex-grow overflow-y-auto p-4 space-y-6">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800">{service.name}</h2>
                    <p className="text-gray-500">with {service.doctor.name}</p>
                </div>

                <div>
                    <h3 className="font-bold text-gray-800 mb-2">Select Date</h3>
                    <div className="flex gap-3">
                        {availableDates.map(date => (
                            <button
                                key={date}
                                onClick={() => setSelectedDate(date)}
                                className={`flex-1 font-bold py-3 rounded-xl transition-colors ${selectedDate === date ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 border'}`}
                            >
                                {date}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-gray-800 mb-2">Select Time Slot</h3>
                    <div className="grid grid-cols-3 gap-3">
                         {timeSlots.map(time => (
                            <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={`font-semibold py-3 rounded-xl transition-colors text-center ${selectedTime === time ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 border'}`}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="p-4 bg-white border-t-2 border-gray-100">
                 <button
                    onClick={handleConfirmBooking}
                    disabled={!selectedTime}
                    className="w-full bg-yellow-500 text-black font-bold py-4 rounded-xl text-lg disabled:bg-gray-300 disabled:text-gray-500"
                >
                    Confirm & Proceed
                </button>
            </div>
        </div>
    );
};

export default BookingScreen;