import React from "react";

const MyItems = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">My Items</h1>
        <p className="text-slate-600 mb-8">
          Manage your posted lost and found items here.
        </p>

        <div className="overflow-x-auto bg-white rounded-2xl shadow">
          <table className="table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Type</th>
                <th>Location</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Black Wallet</td>
                <td>Lost</td>
                <td>Library Gate</td>
                <td>2026-04-18</td>
                <td className="space-x-2">
                  <button className="btn btn-sm bg-yellow-500 text-white border-none">
                    Update
                  </button>
                  <button className="btn btn-sm bg-red-500 text-white border-none">
                    Delete
                  </button>
                </td>
              </tr>

              <tr>
                <td>Blue Backpack</td>
                <td>Found</td>
                <td>Cafeteria</td>
                <td>2026-04-17</td>
                <td className="space-x-2">
                  <button className="btn btn-sm bg-yellow-500 text-white border-none">
                    Update
                  </button>
                  <button className="btn btn-sm bg-red-500 text-white border-none">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyItems;