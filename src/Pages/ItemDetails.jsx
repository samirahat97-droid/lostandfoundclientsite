import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

const ItemDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8000/items/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setItem(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading item:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="bg-white shadow rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-red-500">Item not found</h2>
          <Link to="/all-items" className="btn mt-5 bg-indigo-600 text-white">
            Back to Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="bg-slate-200 h-[420px]">
            <img
              src={
                item.image ||
                "https://i.ibb.co.com/2gkRqQJ/no-image-placeholder.png"
              }
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            <div className="flex gap-3 mb-5">
              <span
                className={`px-4 py-1 rounded-full text-sm font-bold ${
                  item.type === "lost"
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {item.type}
              </span>

              <span className="px-4 py-1 rounded-full text-sm font-bold bg-slate-100 text-slate-600">
                {item.status || "open"}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold text-slate-800 mb-4">
              {item.title}
            </h1>

            <p className="text-slate-600 mb-6 leading-relaxed">
              {item.description}
            </p>

            <div className="space-y-3 text-slate-700">
              <p>
                <span className="font-bold">Category:</span> {item.category}
              </p>
              <p>
                <span className="font-bold">Location:</span> {item.location}
              </p>
              <p>
                <span className="font-bold">Date:</span> {item.date}
              </p>
              <p>
                <span className="font-bold">Contact:</span> {item.contactInfo}
              </p>
              <p>
                <span className="font-bold">Posted By:</span>{" "}
                {item.userName || "Unknown"}
              </p>
              <p>
                <span className="font-bold">Email:</span> {item.userEmail}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/all-items"
                className="btn bg-slate-800 text-white border-none hover:bg-slate-900"
              >
                Back to Items
              </Link>

              <a
                href={`mailto:${item.userEmail}`}
                className="btn bg-indigo-600 text-white border-none hover:bg-indigo-700"
              >
                Contact Owner/Finder
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;