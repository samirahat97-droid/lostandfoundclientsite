import React from "react";

const LostItems = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Lost Items</h1>
        <p className="text-slate-600 mb-8 max-w-3xl">
          Browse all reported lost items. This page helps users search for
          missing belongings using an organized and centralized list. :contentReference
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold text-slate-800">Black Wallet</h2>
            <p className="text-slate-600 mt-2">Location: University Gate</p>
            <p className="text-slate-600">Date: 2026-04-18</p>
            <button className="btn btn-sm mt-4 bg-indigo-500 text-white border-none">
              View Details
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold text-slate-800">Student ID Card</h2>
            <p className="text-slate-600 mt-2">Location: Library Area</p>
            <p className="text-slate-600">Date: 2026-04-17</p>
            <button className="btn btn-sm mt-4 bg-indigo-500 text-white border-none">
              View Details
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold text-slate-800">Mobile Phone</h2>
            <p className="text-slate-600 mt-2">Location: Bus Stand</p>
            <p className="text-slate-600">Date: 2026-04-16</p>
            <button className="btn btn-sm mt-4 bg-indigo-500 text-white border-none">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LostItems;