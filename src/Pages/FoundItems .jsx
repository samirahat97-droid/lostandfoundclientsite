import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const FoundItems = () => {
  const [items, setItems] = useState([]);
  const [displayItems, setDisplayItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/items")
      .then((res) => res.json())
      .then((data) => {
        const foundItems = data.filter((item) => item.type === "found");
        setItems(foundItems);
        setDisplayItems(foundItems);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading found items:", error);
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
    const search = searchText.toLowerCase();

    const filtered = items.filter(
      (item) =>
        item.title?.toLowerCase().includes(search) ||
        item.category?.toLowerCase().includes(search) ||
        item.location?.toLowerCase().includes(search)
    );

    setDisplayItems(filtered);
  };

  const handleReset = () => {
    setSearchText("");
    setDisplayItems(items);
  };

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
          <h1 className="text-4xl font-bold text-slate-800">Found Items</h1>
          <p className="text-slate-600 mt-3">
            Browse all found items reported by users.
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

            <button
              onClick={handleSearch}
              className="btn bg-green-600 text-white border-none hover:bg-green-700"
            >
              Search
            </button>

            <button
              onClick={handleReset}
              className="btn bg-slate-700 text-white border-none hover:bg-slate-800"
            >
              Reset
            </button>
          </div>
        </div>

        {displayItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-700">
              No found items available
            </h2>
            <p className="text-slate-500 mt-2">
              No one has reported a found item yet.
            </p>
            <Link
              to="/add-item"
              className="btn mt-5 bg-green-600 text-white border-none"
            >
              Add Found Item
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
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-600">
                      Found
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
                    className="btn w-full bg-green-600 text-white border-none hover:bg-green-700"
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

export default FoundItems;