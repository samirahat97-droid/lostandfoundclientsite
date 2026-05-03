import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const AllItems = () => {
  const [items, setItems] = useState([]);
  const [displayItems, setDisplayItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    fetch("http://localhost:8000/items")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setDisplayItems(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading items:", error);
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (status) => {
    if (status === "returned") {
      return "bg-green-100 text-green-700";
    }

    if (status === "in-progress") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  };

  const handleSearchAndFilter = () => {
    let filtered = items;

    if (filterType !== "all") {
      filtered = filtered.filter((item) => item.type === filterType);
    }

    if (searchText.trim() !== "") {
      const search = searchText.toLowerCase();

      filtered = filtered.filter(
        (item) =>
          item.title?.toLowerCase().includes(search) ||
          item.category?.toLowerCase().includes(search) ||
          item.location?.toLowerCase().includes(search)
      );
    }

    setDisplayItems(filtered);
  };

  const handleReset = () => {
    setSearchText("");
    setFilterType("all");
    setDisplayItems(items);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-800">
            Browse Lost & Found Items
          </h1>
          <p className="text-slate-600 mt-3">
            Search and filter reported lost and found items easily.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-10">
          <div className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search by title, category, or location"
              className="input input-bordered w-full md:col-span-2"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <select
              className="select select-bordered w-full"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Items</option>
              <option value="lost">Lost Items</option>
              <option value="found">Found Items</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={handleSearchAndFilter}
                className="btn flex-1 bg-indigo-600 text-white border-none hover:bg-indigo-700"
              >
                Search
              </button>

              <button
                onClick={handleReset}
                className="btn flex-1 bg-slate-700 text-white border-none hover:bg-slate-800"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {displayItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-700">
              No items found
            </h2>
            <p className="text-slate-500 mt-2">
              Try another search or add a new item.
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
            {displayItems.map((item) => (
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

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(
                        item.status
                      )}`}
                    >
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