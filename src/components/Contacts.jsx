import React from 'react';
import { Phone, Mail, Users, Pencil, Trash2 } from 'lucide-react';

export default function Contacts({ contacts, searchTerm, onEdit, onDelete }) {
  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Customer Directory</h1>

      <table className="w-full bg-[#141414] rounded-2xl overflow-hidden">
        <thead className="bg-white/5">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length > 0 ? (
            filtered.map(c => (
              <tr key={c.id} className="border-t border-white/5 hover:bg-white/[0.03]">
                <td className="p-4 font-semibold">{c.name}</td>

                <td className="p-4">
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Phone size={14} />
                    {c.phone}
                  </div>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Mail size={14} />
                    {c.email}
                  </div>
                </td>

                <td className="p-4">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(c)}
                      className="text-blue-400 hover:text-blue-300"
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => onDelete(c.id)}
                      className="text-red-400 hover:text-red-300"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="p-10 text-center text-neutral-500">
                <div className="flex flex-col items-center gap-2">
                  <Users size={32} />
                  <span>No contacts found</span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
