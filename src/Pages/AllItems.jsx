import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const AllItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/items")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading items:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-800">Browse All Items</h1>
          <p className="text-slate-600 mt-3">
            Explore all reported lost and found items from the system.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-700">
              No items found
            </h2>
            <p className="text-slate-500 mt-2">
              Be the first to report a lost or found item.
            </p>
            <Link
              to="/add-item"
              className="btn mt-5 bg-indigo-600 text-white border-none"
            >
              Add Item
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-56 bg-slate-200">
                  <img
                    src={
                      item.image ||
                      "https://i.ibb.co.com/2gkRqQJ/no-image-placeholder.png"
                    }
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        item.type === "lost"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {item.type}
                    </span>

                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                      {item.status || "open"}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-800 mb-2">
                    {item.title}
                  </h2>

                  <p className="text-slate-600 text-sm mb-1">
                    <span className="font-semibold">Category:</span>{" "}
                    {item.category}
                  </p>

                  <p className="text-slate-600 text-sm mb-1">
                    <span className="font-semibold">Location:</span>{" "}
                    {item.location}
                  </p>

                  <p className="text-slate-600 text-sm mb-4">
                    <span className="font-semibold">Date:</span> {item.date}
                  </p>

                  <p className="text-slate-500 text-sm line-clamp-2 mb-5">
                    {item.description}
                  </p>

                  <Link
                    to={`/items/${item._id}`}
                    className="btn w-full bg-indigo-600 text-white border-none hover:bg-indigo-700"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllItems;