import React from "react";
import { Search, Plus } from "lucide-react";

export default function TopBar({
  searchTerm,
  setSearchTerm,
  onAdd,
  label = "Contact" // default
}) {
  return (
    <header className="h-20 flex items-center justify-between px-10 border-b border-white/5">
      {/* Search */}
      <div className="relative w-96">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
          size={18}
        />
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={`Search ${label.toLowerCase()}s...`}
          className="w-full bg-white/5 rounded-xl py-2 pl-10 pr-4"
        />
      </div>

      {/* Add Button */}
      <button
        onClick={onAdd}
        className="bg-primary px-6 py-2 rounded-xl font-semibold flex items-center gap-2"
      >
        <Plus size={18} />
        Add {label}
      </button>
    </header>
  );
}
