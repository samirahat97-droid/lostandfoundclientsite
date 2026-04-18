import React from "react";

const AllItems = () => {
  return (
    <div className="min-h-screen bg-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Browse All Items</h1>
        <p className="text-slate-600 mb-8 max-w-3xl">
          Explore all lost and found posts from one centralized system. This
          supports easy reporting and item discovery. :contentReference[oaicite:10]{index=10}
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search item name..."
            className="input input-bordered w-full"
          />
          <select className="select select-bordered w-full md:w-60">
            <option>All Types</option>
            <option>Lost</option>
            <option>Found</option>
          </select>
          <button className="btn bg-indigo-600 text-white border-none">
            Search
          </button>
        </div>

        <div className="overflow-x-auto bg-slate-50 rounded-2xl shadow">
          <table className="table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Type</th>
                <th>Location</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Black Wallet</td>
                <td>Lost</td>
                <td>Library Gate</td>
                <td>2026-04-18</td>
                <td>Open</td>
              </tr>
              <tr>
                <td>Blue Backpack</td>
                <td>Found</td>
                <td>Cafeteria</td>
                <td>2026-04-17</td>
                <td>Available</td>
              </tr>
              <tr>
                <td>Student ID Card</td>
                <td>Lost</td>
                <td>Main Hall</td>
                <td>2026-04-15</td>
                <td>Open</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllItems;