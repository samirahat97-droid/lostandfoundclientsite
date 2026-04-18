import React from "react";

const FoundItems = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Found Items</h1>
        <p className="text-slate-600 mb-8 max-w-3xl">
          Browse all registered found items so owners can identify and recover
          their belongings more easily. :contentReference
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold text-slate-800">Blue Backpack</h2>
            <p className="text-slate-600 mt-2">Location: Cafeteria</p>
            <p className="text-slate-600">Date: 2026-04-18</p>
            <button className="btn btn-sm mt-4 bg-green-500 text-white border-none">
              View Details
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold text-slate-800">Office Keys</h2>
            <p className="text-slate-600 mt-2">Location: Main Entrance</p>
            <p className="text-slate-600">Date: 2026-04-17</p>
            <button className="btn btn-sm mt-4 bg-green-500 text-white border-none">
              View Details
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold text-slate-800">Notebook</h2>
            <p className="text-slate-600 mt-2">Location: Classroom 204</p>
            <p className="text-slate-600">Date: 2026-04-15</p>
            <button className="btn btn-sm mt-4 bg-green-500 text-white border-none">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoundItems;