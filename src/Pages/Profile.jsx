import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Authprovider/Authprovider";

const Profile = () => {
  const { user } = useContext(AuthContext);

  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [ownerClaims, setOwnerClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) {
      setLoading(false);
      return;
    }

    Promise.all([
      fetch(`http://localhost:8000/my-items/${user.email}`).then((res) =>
        res.json()
      ),
      fetch(`http://localhost:8000/claims/${user.email}`).then((res) =>
        res.json()
      ),
      fetch(`http://localhost:8000/owner-claims/${user.email}`).then((res) =>
        res.json()
      ),
    ])
      .then(([myItemsData, myClaimsData, ownerClaimsData]) => {
        setItems(myItemsData);
        setClaims(myClaimsData);
        setOwnerClaims(ownerClaimsData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Profile loading error:", error);
        setLoading(false);
      });
  }, [user?.email]);

  const lostItems = items.filter((item) => item.type === "lost").length;
  const foundItems = items.filter((item) => item.type === "found").length;
  const returnedItems = items.filter((item) => item.status === "returned").length;
  const pendingClaims = ownerClaims.filter(
    (claim) => claim.status === "pending"
  ).length;

  const recentItems = items.slice(0, 3);
  const recentClaims = claims.slice(0, 3);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 opacity-90"></div>
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-300/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <p className="inline-flex px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold mb-5">
                Lost & Found Member Profile
              </p>

              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Welcome back, <br />
                {user?.displayName || "User"}
              </h1>

              <p className="text-slate-100 mt-5 max-w-2xl text-lg">
                Manage your posted items, claim requests, and account activity
                from one premium profile dashboard.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/add-item"
                  className="btn bg-white text-indigo-700 border-none hover:bg-slate-100"
                >
                  Add New Item
                </Link>

                <Link
                  to="/dashboard"
                  className="btn bg-slate-900/80 text-white border border-white/20 hover:bg-slate-900"
                >
                  Go to Dashboard
                </Link>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-center">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-32 h-32 rounded-full mx-auto mb-5 border-4 border-white/70 object-cover shadow-xl"
                />
              ) : (
                <div className="w-32 h-32 rounded-full mx-auto mb-5 bg-white text-indigo-700 flex items-center justify-center text-5xl font-extrabold shadow-xl">
                  {user?.displayName?.charAt(0) || "U"}
                </div>
              )}

              <h2 className="text-2xl font-bold">
                {user?.displayName || "User Name"}
              </h2>
              <p className="text-slate-200 mt-2 break-all">
                {user?.email || "No email found"}
              </p>

              <div className="mt-5 inline-flex px-4 py-2 rounded-full bg-green-400/20 text-green-100 border border-green-300/30 text-sm font-bold">
                Active Account
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-slate-100 text-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20 relative z-10 mb-10">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <p className="text-slate-500 font-semibold">My Posts</p>
              <h3 className="text-4xl font-extrabold mt-2">{items.length}</h3>
              <p className="text-sm text-slate-400 mt-2">Total posted items</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <p className="text-slate-500 font-semibold">Lost Reports</p>
              <h3 className="text-4xl font-extrabold mt-2 text-red-500">
                {lostItems}
              </h3>
              <p className="text-sm text-slate-400 mt-2">Items you lost</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <p className="text-slate-500 font-semibold">Found Reports</p>
              <h3 className="text-4xl font-extrabold mt-2 text-green-500">
                {foundItems}
              </h3>
              <p className="text-sm text-slate-400 mt-2">Items you found</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <p className="text-slate-500 font-semibold">Pending Reviews</p>
              <h3 className="text-4xl font-extrabold mt-2 text-yellow-500">
                {pendingClaims}
              </h3>
              <p className="text-sm text-slate-400 mt-2">
                Claims on your items
              </p>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Account Details */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100">
              <h2 className="text-2xl font-bold mb-6">Account Details</h2>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-slate-500">Display Name</p>
                  <p className="font-bold text-slate-800">
                    {user?.displayName || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Email Address</p>
                  <p className="font-bold text-slate-800 break-all">
                    {user?.email || "No email found"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Account Type</p>
                  <p className="font-bold text-slate-800">Regular User</p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Recovered / Returned</p>
                  <p className="font-bold text-green-600">
                    {returnedItems} item(s)
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-3">
                <Link
                  to="/my-items"
                  className="btn bg-indigo-600 text-white border-none hover:bg-indigo-700"
                >
                  Manage My Items
                </Link>
                <Link
                  to="/my-claims"
                  className="btn bg-purple-600 text-white border-none hover:bg-purple-700"
                >
                  View My Claims
                </Link>
              </div>
            </div>

            {/* Recent Posts */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8 border border-slate-100">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold">Recent Posted Items</h2>
                  <p className="text-slate-500">
                    Latest items you added to the system.
                  </p>
                </div>
                <Link to="/my-items" className="btn btn-sm bg-slate-900 text-white">
                  View All
                </Link>
              </div>

              {recentItems.length === 0 ? (
                <div className="bg-slate-50 rounded-2xl p-8 text-center">
                  <h3 className="text-xl font-bold">No posted items yet</h3>
                  <p className="text-slate-500 mt-2">
                    Start by reporting a lost or found item.
                  </p>
                  <Link
                    to="/add-item"
                    className="btn mt-5 bg-indigo-600 text-white border-none"
                  >
                    Add Item
                  </Link>
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-4">
                  {recentItems.map((item) => (
                    <div
                      key={item._id}
                      className="rounded-2xl border border-slate-100 overflow-hidden bg-slate-50"
                    >
                      <img
                        src={
                          item.image ||
                          "https://i.ibb.co.com/2gkRqQJ/no-image-placeholder.png"
                        }
                        alt={item.title}
                        className="h-36 w-full object-cover"
                      />
                      <div className="p-4">
                        <span
                          className={`text-xs font-bold px-3 py-1 rounded-full ${
                            item.type === "lost"
                              ? "bg-red-100 text-red-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {item.type}
                        </span>
                        <h3 className="font-bold mt-3 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-500 line-clamp-1">
                          {item.location}
                        </p>
                        <Link
                          to={`/items/${item._id}`}
                          className="btn btn-sm mt-4 w-full bg-indigo-600 text-white border-none"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Claim Activity */}
            <div className="lg:col-span-3 bg-white rounded-3xl shadow-lg p-8 border border-slate-100">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold">Claim Activity</h2>
                  <p className="text-slate-500">
                    Your latest submitted claim requests.
                  </p>
                </div>
                <Link
                  to="/my-claims"
                  className="btn btn-sm bg-purple-600 text-white border-none"
                >
                  View Claims
                </Link>
              </div>

              {recentClaims.length === 0 ? (
                <div className="bg-slate-50 rounded-2xl p-8 text-center">
                  <h3 className="text-xl font-bold">No claim activity yet</h3>
                  <p className="text-slate-500 mt-2">
                    Browse items and submit a claim request when something
                    belongs to you.
                  </p>
                  <Link
                    to="/all-items"
                    className="btn mt-5 bg-slate-900 text-white border-none"
                  >
                    Browse Items
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Owner</th>
                        <th>Status</th>
                        <th>Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentClaims.map((claim) => (
                        <tr key={claim._id}>
                          <td className="font-bold">{claim.itemTitle}</td>
                          <td>{claim.ownerEmail}</td>
                          <td>
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                              {claim.status || "pending"}
                            </span>
                          </td>
                          <td className="max-w-md">{claim.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;