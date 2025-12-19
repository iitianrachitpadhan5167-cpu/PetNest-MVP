
import React from 'react';
import { useUser } from '../context/UserContext';
import { MOCK_APPOINTMENTS, MOCK_SELLER_ORDERS } from '../data';
import type { Appointment, SellerOrder } from '../types';

const AppointmentCard: React.FC<{ appointment: Appointment }> = ({ appointment }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm flex items-center">
        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center mr-4">
            {appointment.petName.charAt(0)}
        </div>
        <div className="flex-grow">
            <p className="font-bold text-gray-800">{appointment.petName} <span className="text-sm font-normal text-gray-500">({appointment.ownerName})</span></p>
            <p className="text-sm text-gray-600">{appointment.service}</p>
        </div>
        <div className="text-right">
            <p className="font-bold text-gray-800">{appointment.time}</p>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${appointment.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {appointment.status}
            </span>
        </div>
    </div>
);

const DoctorDashboard: React.FC = () => (
    <div className="p-4 space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl text-center">
                <p className="text-sm text-blue-700 font-semibold">TODAY'S PATIENTS</p>
                <p className="text-3xl font-bold text-blue-900 mt-1">12</p>
            </div>
             <div className="bg-green-50 p-4 rounded-xl text-center">
                <p className="text-sm text-green-700 font-semibold">EARNINGS</p>
                <p className="text-3xl font-bold text-green-900 mt-1">₹12,500</p>
            </div>
        </div>
        <div>
            <h2 className="text-lg font-bold text-gray-800 mb-3">Upcoming Appointments</h2>
            <div className="space-y-3">
                {MOCK_APPOINTMENTS.map(app => <AppointmentCard key={app.id} appointment={app} />)}
            </div>
        </div>
    </div>
);


const OrderCard: React.FC<{ order: SellerOrder }> = ({ order }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="flex justify-between items-start">
            <div>
                <p className="font-bold text-gray-800">{order.orderNumber} <span className="text-sm font-normal text-gray-500">({order.customerName})</span></p>
                <p className="text-sm text-gray-600">{order.items}</p>
            </div>
            <div className="text-right">
                <p className="font-bold text-lg text-gray-800">₹{order.price}</p>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${order.status === 'New' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                    {order.status}
                </span>
            </div>
        </div>
        <div className="flex gap-3 mt-4">
            <button className="flex-1 bg-gray-200 text-gray-700 font-semibold py-2 rounded-lg">Decline</button>
            <button className="flex-1 bg-blue-600 text-white font-semibold py-2 rounded-lg">Accept</button>
        </div>
    </div>
);

const SellerDashboard: React.FC = () => (
    <div className="p-4 space-y-6">
        <div className="grid grid-cols-1 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-sm text-blue-700 font-semibold">TOTAL REVENUE</p>
                <p className="text-3xl font-bold text-blue-900 mt-1">₹85,240</p>
            </div>
             <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                    <p className="text-sm text-gray-500">Active Orders</p>
                    <p className="text-2xl font-bold text-gray-800">8</p>
                 </div>
                 <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                    <p className="text-sm text-gray-500">Products</p>
                    <p className="text-2xl font-bold text-gray-800">45</p>
                 </div>
             </div>
        </div>
        <div>
            <h2 className="text-lg font-bold text-gray-800 mb-3">Recent Orders</h2>
            <div className="space-y-3">
                {MOCK_SELLER_ORDERS.map(order => <OrderCard key={order.id} order={order} />)}
            </div>
        </div>
    </div>
);

const DashboardScreen: React.FC = () => {
  const { role } = useUser();

  if (role === 'doctor') {
    return <DoctorDashboard />;
  }
  
  if (role === 'seller') {
    return <SellerDashboard />;
  }

  return <div>Invalid Role</div>;
};

export default DashboardScreen;
