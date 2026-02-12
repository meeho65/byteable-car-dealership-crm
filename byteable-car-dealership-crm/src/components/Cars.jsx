import React from "react";
import { Car, Calendar, BadgeDollarSign, Image as ImageIcon, Pencil, Trash2 } from "lucide-react";

export default function Cars({ cars = [], searchTerm = "", onEdit, onDelete }) {
  const term = searchTerm.toLowerCase();

  const filtered = cars.filter((car) =>
    (car.make || "").toLowerCase().includes(term) ||
    (car.model || "").toLowerCase().includes(term) ||
    (car.year ?? "").toString().includes(searchTerm) ||
    (car.price ?? "").toString().includes(searchTerm) ||
    (car.desciption || "").toLowerCase().includes(term)
  );

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Car Registry</h1>

      {filtered.length === 0 ? (
        <div className="bg-[#141414] rounded-2xl p-12 text-center text-neutral-500">
          <div className="flex flex-col items-center gap-2">
            <Car size={36} />
            <span>No Vehicle found</span>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((car) => (
            <div
              key={car.id}
              className="bg-[#141414] rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition"
            >
{/* Image */}
<div className="h-44 bg-black/30 flex items-center justify-center">
  {car.picture ? (
    <img
      src={
        car.picture.startsWith("http")
          ? car.picture
          : `http://127.0.0.1:8000${car.picture}`
      }
      alt={`${car.make || ""} ${car.model || "Car"}`}
      className="w-full h-full object-cover"
    />
  ) : (
    <div className="flex flex-col items-center gap-2 text-neutral-500">
      <ImageIcon size={28} />
      <span className="text-sm">No image</span>
    </div>
  )}
</div>


              {/* Content */}
              <div className="p-4 space-y-2">
                <div className="font-semibold leading-tight">
                  {(car.make ? car.make + " " : "") + (car.model || "Unknown Model")}
                </div>

                <div className="flex items-center justify-between text-sm text-neutral-400">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} />
                    {car.year || "—"}
                  </span>

                  <span className="flex items-center gap-2">
                    <BadgeDollarSign size={14} />
                    {car.price ?? "—"}
                  </span>
                
                  
                </div>
                <div className="text-xs text-neutral-500 mt-1">AI generated Description</div>

                <div className="pt-3 border-t border-white/5 mt-3">
  <p className="text-sm text-neutral-400 leading-relaxed whitespace-pre-wrap break-words">
    {car.description?.trim()
      ? car.description
      : "I connected the OpenAI API for automatic vehicle description generation, but due to billing requirements (quota limit), the AI feature was disabled and vehicles are currently saved without generated descriptions."}
  </p>
</div>


                {/* Actions */}
                <div className="pt-3 flex items-center gap-2">
                  <button
                    onClick={() => onEdit?.(car)}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 py-2 text-sm"
                    title="Edit"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete?.(car.id)}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 py-2 text-sm"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
