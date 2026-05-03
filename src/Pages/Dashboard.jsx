import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Authprovider/Authprovider";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:8000/items").then((res) => res.json()),
      user?.email
        ? fetch(`http://localhost:8000/claims/${user.email}`).then((res) =>
            res.json()
          )
        : Promise.resolve([]),
    ])
      .then(([itemsData, claimsData]) => {
        setItems(itemsData);
        setClaims(claimsData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Dashboard error:", error);
        setLoading(false);
      });
  }, [user?.email]);

  const totalItems = items.length;
  const lostItems = items.filter((item) => item.type === "lost").length;
  const foundItems = items.filter((item) => item.type === "found").length;
  const returnedItems = items.filter(
    (item) => item.status === "returned"
  ).length;
  const myItems = items.filter(
    (item) => item.userEmail === user?.email
  ).length;
  const myClaims = claims.length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  const cards = [
    {
      title: "Total Items",
      value: totalItems,
      color: "from-indigo-500 to-purple-600",
      icon: "📦",
    },
    {
      title: "Lost Items",
      value: lostItems,
      color: "from-red-500 to-pink-600",
      icon: "🔍",
    },
    {
      title: "Found Items",
      value: foundItems,
      color: "from-green-500 to-emerald-600",
      icon: "✅",
    },
    {
      title: "Returned",
      value: returnedItems,
      color: "from-yellow-500 to-orange-500",
      icon: "🎉",
    },
    {
      title: "My Posts",
      value: myItems,
      color: "from-blue-500 to-cyan-600",
      icon: "📝",
    },
    {
      title: "My Claims",
      value: myClaims,
      color: "from-violet-500 to-fuchsia-600",
      icon: "📨",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-600 mt-2">
            Overview of your Lost & Found system
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {cards.map((card, i) => (
            <div
              key={i}
              className={`bg-gradient-to-r ${card.color} p-6 rounded-3xl text-white shadow-lg`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-white/80 text-sm">{card.title}</p>
                  <h2 className="text-4xl font-bold mt-2">{card.value}</h2>
                </div>
                <span className="text-5xl">{card.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              Quick Actions
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                to="/add-item"
                className="btn bg-indigo-600 text-white border-none"
              >
                Add Item
              </Link>

              <Link
                to="/all-items"
                className="btn bg-slate-800 text-white border-none"
              >
                Browse Items
              </Link>

              <Link
                to="/my-items"
                className="btn bg-blue-600 text-white border-none"
              >
                My Items
              </Link>

              <Link
                to="/my-claims"
                className="btn bg-purple-600 text-white border-none"
              >
                My Claims
              </Link>
            </div>
          </div>

          {/* User Info */}
          <div className="bg-white rounded-3xl shadow p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              Account Info
            </h2>

            <div className="flex items-center gap-4">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-20 h-20 rounded-full border-4 border-indigo-400"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-3xl font-bold">
                  {user?.displayName?.charAt(0) || "U"}
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  {user?.displayName || "User"}
                </h3>
                <p className="text-slate-600">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;