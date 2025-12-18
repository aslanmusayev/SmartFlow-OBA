import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    FiHome,
    FiUsers,
    FiShoppingCart,
    FiBox,
    FiPieChart,
    FiSettings,
    FiLogOut
} from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const menuItems = [
        { path: '/', name: 'Dashboard', icon: <FiHome /> },
        { path: '/pos', name: 'Kassa (POS)', icon: <FiShoppingCart /> },
        { path: '/crm', name: 'Müştərilər', icon: <FiUsers /> },
        { path: '/inventory', name: 'Anbar', icon: <FiBox /> },
        { path: '/analytics', name: 'Analitika', icon: <FiPieChart /> },
        { path: '/settings', name: 'Tənzimləmələr', icon: <FiSettings /> },
    ];

    return (
        <div className="h-screen w-64 bg-card border-r border-[#2d313a] flex flex-col fixed left-0 top-0 z-50">
            {/* Brand Logo */}
            <div className="p-6 flex items-center justify-center border-b border-[#2d313a]">
                <h1 className="text-2xl font-bold text-gradient">SmartFlow</h1>
                <span className="text-xs ml-2 text-primary bg-primary/10 px-2 py-1 rounded">OBA</span>
            </div>

            {/* Menu */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-3 p-3 rounded-xl transition-all duration-300
              ${isActive
                                ? 'bg-primary text-black font-bold shadow-[0_0_15px_var(--primary-glow)]'
                                : 'text-gray-400 hover:bg-[#22262e] hover:text-white'}
            `}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* User Info */}
            <div className="p-4 border-t border-[#2d313a]">
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#22262e] cursor-pointer transition">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-black font-bold">
                        A
                    </div>
                    <div>
                        <p className="text-sm font-bold text-white">Admin</p>
                        <p className="text-xs text-gray-400">Baş Ofis</p>
                    </div>
                    <FiLogOut className="ml-auto text-gray-400 hover:text-red-500" />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
