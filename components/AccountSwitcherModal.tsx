
import React from 'react';
import { useUser, UserRole } from '../context/UserContext';
import { UserIcon, VetIcon, StoreIcon, CheckCircleIcon } from './icons';
import { useNavigate } from 'react-router-dom';


const AccountSwitcherModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { role, setRole } = useUser();
    const navigate = useNavigate();

    const handleRoleChange = (newRole: UserRole) => {
        setRole(newRole);
        onClose();
        // Navigate to the default page for the new role
        if (newRole === 'customer') {
            navigate('/app/home');
        } else {
            navigate('/app/dashboard');
        }
    };
    
    const handleSignOut = () => {
        onClose();
        navigate('/');
    };

    const roles: { id: UserRole; icon: React.FC<any>; title: string; desc: string }[] = [
        { id: 'customer', icon: UserIcon, title: 'Customer', desc: 'Buy products & book services' },
        { id: 'doctor', icon: VetIcon, title: 'Doctor / Vet', desc: 'Manage appointments & patients' },
        { id: 'seller', icon: StoreIcon, title: 'Seller / Breeder', desc: 'Manage shop & pet listings' },
    ];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end items-end z-50" onClick={onClose}>
            <div className="bg-white rounded-t-2xl w-full max-w-sm p-4 pt-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-lg font-bold text-gray-800 px-2">Switch Account</h2>
                <div className="space-y-3 mt-4">
                    {roles.map((r) => (
                        <button key={r.id} onClick={() => handleRoleChange(r.id)} className={`w-full flex items-center text-left p-3 rounded-xl border-2 transition-colors ${role === r.id ? 'border-blue-500 bg-blue-50' : 'border-transparent bg-gray-100'}`}>
                            <r.icon className={`w-6 h-6 mr-4 ${role === r.id ? 'text-blue-600' : 'text-gray-500'}`} />
                            <div className="flex-grow">
                                <p className="font-semibold text-gray-800">{r.title}</p>
                                <p className="text-sm text-gray-500">{r.desc}</p>
                            </div>
                            {role === r.id && <CheckCircleIcon className="w-6 h-6 text-blue-600" />}
                        </button>
                    ))}
                </div>
                <div className="mt-6 border-t pt-4">
                     <button onClick={handleSignOut} className="w-full text-left p-3 text-red-600 font-semibold">Sign Out</button>
                </div>
            </div>
        </div>
    );
};

export default AccountSwitcherModal;
