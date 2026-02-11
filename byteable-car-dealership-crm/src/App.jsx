import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import Contacts from "./components/Contacts";
import Cars from "./components/Cars";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");

  // CONTACTS
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

  // CARS (vehicles)
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);

  // ✅ Helpers to reload from Django
  const loadCustomers = async () => {
    const r = await fetch("/api/customers/");
    const data = await r.json();
    setContacts(data);
  };

  const loadVehicles = async () => {
    const r = await fetch("/api/vehicles/");
    const data = await r.json();
    setCars(data);
  };

  // ✅ Initial load
  useEffect(() => {
    loadCustomers().catch((err) => console.error("CUSTOMERS FETCH ERROR:", err));
    loadVehicles().catch((err) => console.error("VEHICLES FETCH ERROR:", err));
  }, []);

  // ✅ CONTACT SAVE (POST for add, PATCH for edit)
  const handleSaveContact = async (contact) => {
    try {
      const isEdit = !!contact.id;
      const url = isEdit ? `/api/customers/${contact.id}/` : "/api/customers/";
      const method = isEdit ? "PATCH" : "POST";

      const r = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
        }),
      });

      if (!r.ok) {
        const err = await r.json();
        console.error("Customer save error:", err);
        alert("Customer save failed. Check console.");
        return;
      }

      setEditingContact(null);
      await loadCustomers();
    } catch (e) {
      console.error(e);
      alert("Customer save failed (network).");
    }
  };

  // ✅ VEHICLE SAVE (POST for add, PATCH for edit) (customer + picture)
  // Backend fields: customer, make, model, year, price, picture
  const handleSaveCar = async (car) => {
    try {
      const isEdit = !!car.id;
      const url = isEdit ? `/api/vehicles/${car.id}/` : "/api/vehicles/";
      const method = isEdit ? "PATCH" : "POST";

      const fd = new FormData();

      // backend expects "customer"
      const customerValue = car.customer_id ?? car.customer;
      fd.append("customer", customerValue);

      fd.append("make", car.make || "");
      fd.append("model", car.model || "");
      fd.append("year", car.year);
      fd.append("price", car.price);

      // picture upload (File)
      if (car.pictureFile) fd.append("picture", car.pictureFile);

      const r = await fetch(url, { method, body: fd });

      if (!r.ok) {
        const err = await r.json();
        console.error("Vehicle save error:", err);
        alert("Vehicle save failed. Check console.");
        return;
      }

      setEditingCar(null);
      await loadVehicles();
    } catch (e) {
      console.error(e);
      alert("Vehicle save failed (network).");
    }
  };

  // ✅ DELETE handlers
  const handleDeleteContact = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    const r = await fetch(`/api/customers/${id}/`, { method: "DELETE" });
    if (!r.ok) {
      alert("Customer delete failed");
      return;
    }
    await loadCustomers();
  };

  const handleDeleteCar = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;

    const r = await fetch(`/api/vehicles/${id}/`, { method: "DELETE" });
    if (!r.ok) {
      alert("Vehicle delete failed");
      return;
    }
    await loadVehicles();
  };

  return (
    <div className="flex min-h-screen bg-background text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col">
        <TopBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          label={activeTab === "cars" ? "Car" : "Customer"}
          onAdd={() => {
            if (activeTab === "contacts") {
              setEditingContact({ name: "", phone: "", email: "" });
            }
            if (activeTab === "cars") {
              setEditingCar({
                customer_id: "",
                make: "",
                model: "",
                year: "",
                price: "",
                pictureFile: null,
                picturePreview: "",
              });
            }
          }}
        />

        <div className="p-10">
          {activeTab === "dashboard" && (
            <Dashboard contacts={contacts} cars={cars} />
          )}

          {activeTab === "contacts" && (
            <Contacts
              contacts={contacts}
              searchTerm={searchTerm}
              onEdit={setEditingContact}
              onDelete={handleDeleteContact}
            />
          )}

          {activeTab === "cars" && (
            <Cars
              cars={cars}
              customers={contacts}
              searchTerm={searchTerm}
              onEdit={(car) =>
                setEditingCar({
                  ...car,
                  customer_id: car.customer, // ✅ map backend -> frontend
                  pictureFile: null,
                  picturePreview: car.picture || "",
                })
              }
              onDelete={handleDeleteCar}
            />
          )}
        </div>
      </main>

      {/* CONTACT MODAL */}
      {editingContact && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#141414] p-6 rounded-2xl w-96">
            <h2 className="text-xl font-bold mb-4">
              {editingContact.id ? "Edit Contact" : "Add Contact"}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveContact(editingContact);
              }}
              className="space-y-4"
            >
              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Name"
                value={editingContact.name || ""}
                onChange={(e) =>
                  setEditingContact({ ...editingContact, name: e.target.value })
                }
                required
              />
              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Phone"
                value={editingContact.phone || ""}
                onChange={(e) =>
                  setEditingContact({ ...editingContact, phone: e.target.value })
                }
                required
              />
              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Email"
                type="email"
                value={editingContact.email || ""}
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

      {/* CAR MODAL */}
      {editingCar && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#141414] p-6 rounded-2xl w-96">
            <h2 className="text-xl font-bold mb-4">
              {editingCar.id ? "Edit Car" : "Add Car"}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveCar(editingCar);
              }}
              className="space-y-4"
            >
              {/* Customer (Buyer) */}
              <select
                className="w-full p-3 rounded-xl bg-purple-400 text-black border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                value={editingCar.customer_id ?? ""}
                onChange={(e) =>
                  setEditingCar({ ...editingCar, customer_id: e.target.value })
                }
                required
              >
                <option value="">Select Customer (Buyer)...</option>
                {contacts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.phone})
                  </option>
                ))}
              </select>

              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Make (optional)"
                value={editingCar.make || ""}
                onChange={(e) =>
                  setEditingCar({ ...editingCar, make: e.target.value })
                }
              />

              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Model"
                value={editingCar.model || ""}
                onChange={(e) =>
                  setEditingCar({ ...editingCar, model: e.target.value })
                }
                required
              />

              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Year"
                value={editingCar.year || ""}
                onChange={(e) =>
                  setEditingCar({ ...editingCar, year: e.target.value })
                }
                required
              />

              <input
                className="w-full p-3 rounded bg-white/5"
                placeholder="Price"
                value={editingCar.price || ""}
                onChange={(e) =>
                  setEditingCar({ ...editingCar, price: e.target.value })
                }
                required
              />

              <input
                type="file"
                accept="image/*"
                className="w-full p-3 rounded bg-white/5"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  const preview = URL.createObjectURL(file);
                  setEditingCar((prev) => ({
                    ...prev,
                    pictureFile: file,
                    picturePreview: preview,
                  }));
                }}
              />

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingCar(null)}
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
