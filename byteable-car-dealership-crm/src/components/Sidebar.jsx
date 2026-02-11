import React from 'react';
import { Car, Users, LayoutDashboard } from 'lucide-react';

const NavItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl transition
      ${active ? 'bg-primary/10 text-primary' : 'text-neutral-500 hover:bg-white/5'}`}
  >
    {icon}
    <span className="font-semibold">{label}</span>
  </button>
);

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-72 bg-[#141414] border-r border-white/5 flex flex-col">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
          <Car size={22} />
        </div>
        <span className="text-xl font-bold">AutoCRM</span>
      </div>

      <nav className="px-4 space-y-2">
        <NavItem
          icon={<LayoutDashboard size={18} />}
          label="Dashboard"
          active={activeTab === 'dashboard'}
          onClick={() => setActiveTab('dashboard')}
        />
        <NavItem
          icon={<Users size={18} />}
          label="Contacts"
          active={activeTab === 'contacts'}
          onClick={() => setActiveTab('contacts')}
        />
        <NavItem
          icon={<Users size={18} />}
          label="Cars"
          active={activeTab === 'cars'}
          onClick={() => setActiveTab('cars')}
        />
      </nav>
    </aside>
  );
}
