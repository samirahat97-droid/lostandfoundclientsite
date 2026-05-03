import React, { useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../Authprovider/Authprovider";

const ManageClaims = () => {
  const { user } = useContext(AuthContext);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadClaims = () => {
    if (!user?.email) {
      setClaims([]);
      setLoading(false);
      return;
    }

    fetch(`http://localhost:8000/owner-claims/${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setClaims(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading owner claims:", error);
        setClaims([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadClaims();
  }, [user?.email]);

  const getStatusBadge = (status) => {
    if (status === "approved") return "bg-green-100 text-green-700";
    if (status === "rejected") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  const handleUpdateStatus = (claimId, status) => {
    fetch(`http://localhost:8000/claims/${claimId}`, {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ status }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            title: "Updated!",
            text: `Claim has been ${status}.`,
            icon: "success",
          });

          const updatedClaims = claims.map((claim) =>
            claim._id === claimId ? { ...claim, status } : claim
          );

          setClaims(updatedClaims);
        }
      });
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
          <h1 className="text-4xl font-bold text-slate-800">Manage Claims</h1>
          <p className="text-slate-600 mt-3">
            Review claim requests submitted on your posted items.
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
              When someone claims your posted item, it will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="table">
              <thead>
                <tr className="text-slate-700">
                  <th>Item</th>
                  <th>Claimant</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Proof</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {claims.map((claim) => (
                  <tr key={claim._id}>
                    <td className="font-bold">{claim.itemTitle}</td>
                    <td>{claim.claimantName}</td>
                    <td>{claim.claimantEmail}</td>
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
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            handleUpdateStatus(claim._id, "approved")
                          }
                          disabled={claim.status === "approved"}
                          className="btn btn-sm bg-green-600 text-white border-none hover:bg-green-700 disabled:opacity-50"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            handleUpdateStatus(claim._id, "rejected")
                          }
                          disabled={claim.status === "rejected"}
                          className="btn btn-sm bg-red-500 text-white border-none hover:bg-red-600 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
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

export default ManageClaims;