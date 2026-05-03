import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Authprovider/Authprovider";

const MyClaims = () => {
  const { user } = useContext(AuthContext);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) {
      setClaims([]);
      setLoading(false);
      return;
    }

    fetch(`http://localhost:8000/claims/${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setClaims(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading claims:", error);
        setClaims([]);
        setLoading(false);
      });
  }, [user?.email]);

  const getStatusBadge = (status) => {
    if (status === "approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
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
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-800">My Claims</h1>
          <p className="text-slate-600 mt-3">
            Track all claim requests you submitted.
          </p>
          <p className="text-sm text-slate-500 mt-2">
            Logged in as: {user?.email || "No valid email found"}
          </p>
        </div>

        {claims.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-700">
              No claim requests found.
            </h2>
            <p className="text-slate-500 mt-2">
              Browse items and submit a claim request to see it here.
            </p>

            <Link
              to="/all-items"
              className="btn mt-5 bg-indigo-600 text-white border-none hover:bg-indigo-700"
            >
              Browse Items
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="table">
              <thead>
                <tr className="text-slate-700">
                  <th>Item</th>
                  <th>Type</th>
                  <th>Owner Email</th>
                  <th>Message</th>
                  <th>Proof</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {claims.map((claim) => (
                  <tr key={claim._id}>
                    <td className="font-bold">{claim.itemTitle}</td>
                    <td>{claim.itemType}</td>
                    <td>{claim.ownerEmail}</td>
                    <td className="max-w-xs">{claim.message}</td>
                    <td className="max-w-xs">{claim.proof}</td>
                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(
                          claim.status
                        )}`}
                      >
                        {claim.status || "pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyClaims;