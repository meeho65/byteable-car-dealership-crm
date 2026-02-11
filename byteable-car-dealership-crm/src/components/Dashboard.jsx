import React from 'react';
import { Users, Clock, ShieldCheck } from 'lucide-react';

const Card = ({ title, value, icon }) => (
  <div className="bg-[#141414] p-6 rounded-2xl border border-white/5">
    <div className="mb-2 text-primary">{icon}</div>
    <h3 className="text-sm text-neutral-500">{title}</h3>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);

export default function Dashboard({ contacts }) {
  const recent = contacts.filter(
    c => c.createdAt > Date.now() - 7 * 24 * 60 * 60 * 1000
  ).length;

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Total Contacts" value={contacts.length} icon={<Users size={24} />} />
        <Card title="Total " value={contacts.length} icon={<Users size={24} />} />
        <Card title="Recently Added" value={recent} icon={<Clock size={24} />} />
        <Card title="System Status" value="Online" icon={<ShieldCheck size={24} />} />
      </div>
    </>
  );
}
