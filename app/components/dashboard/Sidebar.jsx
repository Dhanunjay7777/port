'use client';

import { useState } from 'react';
import { FiHome, FiUsers, FiCreditCard, FiBarChart2, FiSettings, FiLogOut } from 'react-icons/fi';

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('Dashboard');

  const menuItems = [
    { title: 'Dashboard', icon: <FiHome size={18} /> },
    { title: 'Users', icon: <FiUsers size={18} /> },
    { title: 'Accounts', icon: <FiCreditCard size={18} /> },
    { title: 'Statistics', icon: <FiBarChart2 size={18} /> },
  ];

  const teams = [
    { name: 'Marketing', color: 'bg-yellow-400' },
    { name: 'Development', color: 'bg-blue-500' },
  ];

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      console.log('User logged out');
    }
  };

  return (
    <aside className="w-64 bg-white min-h-screen flex flex-col px-6 py-8 border-r border-gray-200">
      <div className="mb-10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-teal-400"></div>
        <div>
          <h1 className="text-lg font-semibold text-gray-900">KF Wings</h1>
        </div>
      </div>

      <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-4">Main Menu</p>
      <nav className="flex flex-col gap-1 mb-10">
        {menuItems.map((item) => (
          <HeaderItem
            key={item.title}
            icon={item.icon}
            title={item.title}
            activeItem={activeItem}
            setActiveItem={setActiveItem}
          />
        ))}
      </nav>

      <div className="border-t border-gray-200 pt-6 mb-10">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Teams</h3>
        <div className="flex flex-col gap-2">
          {teams.map((team) => (
            <div
              key={team.name}
              className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 rounded-lg cursor-pointer"
            >
              <div className={`w-2 h-2 ${team.color} rounded-full`}></div>
              <span className="font-medium">{team.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto border-t border-gray-200 pt-6 flex flex-col gap-2">
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 rounded-lg font-medium">
          <FiSettings size={18} />
          <span>Settings</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 rounded-lg font-medium"
        >
          <FiLogOut size={18} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}


function HeaderItem({ icon, title, activeItem, setActiveItem }) {
  return (
    <div
      className={`flex flex-row space-x-3 px-4 py-2 rounded-lg cursor-pointer transition ${
        activeItem === title
          ? 'bg-gray-100 text-gray-900 font-semibold'
          : 'text-gray-500 hover:text-gray-800'
      }`}
      onClick={() => {
        setActiveItem(title);
      }}
    >
      <div className="flex items-center">{icon}</div>
      <div>{title}</div>
    </div>
  );


  
}