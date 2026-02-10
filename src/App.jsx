import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Contacts from './components/Contacts';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('crm_contacts');
    return saved ? JSON.parse(saved) : [];
  });

  const [editingContact, setEditingContact] = useState(null);

  useEffect(() => {
    localStorage.setItem('crm_contacts', JSON.stringify(contacts));
  }, [contacts]);

  // DELETE
  const handleDelete = (id) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  // ADD / EDIT (simple)
  const handleSave = (contact) => {
    if (editingContact) {
      setContacts(
        contacts.map(c => (c.id === editingContact.id ? contact : c))
      );
    } else {
      setContacts([{ ...contact, id: Date.now(), createdAt: Date.now() }, ...contacts]);
    }
    setEditingContact(null);
  };

  return (
    <div className="flex min-h-screen bg-background text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col">
        <TopBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAdd={() => setEditingContact({ name: '', phone: '', email: '' })}
        />

        <div className="p-10">
          {activeTab === 'dashboard' && <Dashboard contacts={contacts} />}

          {activeTab === 'contacts' && (
            <Contacts
              contacts={contacts}
              searchTerm={searchTerm}
              onEdit={setEditingContact}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>

      {/* SIMPLE EDIT / ADD MODAL */}
      {editingContact && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#141414] p-6 rounded-2xl w-96">
            <h2 className="text-xl font-bold mb-4">
              {editingContact.id ? 'Edit Contact' : 'Add Contact'}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSave(editingContact);
              }}
              className="space-y-4"
            >
              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Name"
                value={editingContact.name}
                onChange={(e) =>
                  setEditingContact({ ...editingContact, name: e.target.value })
                }
                required
              />
              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Phone"
                value={editingContact.phone}
                onChange={(e) =>
                  setEditingContact({ ...editingContact, phone: e.target.value })
                }
                required
              />
              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Email"
                type="email"
                value={editingContact.email}
                onChange={(e) =>
                  setEditingContact({ ...editingContact, email: e.target.value })
                }
                required
              />

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingContact(null)}
                  className="flex-1 border border-white/10 rounded py-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary rounded py-2 font-semibold"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
