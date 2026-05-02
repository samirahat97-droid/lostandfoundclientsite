import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../Authprovider/Authprovider";

const MyItems = () => {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMyItems = () => {
    if (!user?.email) return;

    fetch(`http://localhost:8000/my-items/${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading my items:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadMyItems();
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This item will be deleted permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#4f46e5",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:8000/items/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire({
                title: "Deleted!",
                text: "Your item has been deleted.",
                icon: "success",
              });

              const remaining = items.filter((item) => item._id !== id);
              setItems(remaining);
            }
          });
      }
    });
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
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-800">My Items</h1>
          <p className="text-slate-600 mt-3">
            Manage all lost and found items you have posted.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-700">
              You have not posted any items yet.
            </h2>
            <p className="text-slate-500 mt-2">
              Add a lost or found item to see it here.
            </p>
            <Link
              to="/add-item"
              className="btn mt-5 bg-indigo-600 text-white border-none"
            >
              Add Item
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="table">
              <thead>
                <tr className="text-slate-700">
                  <th>Image</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <img
                        src={
                          item.image ||
                          "https://i.ibb.co.com/2gkRqQJ/no-image-placeholder.png"
                        }
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </td>

                    <td className="font-bold">{item.title}</td>

                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          item.type === "lost"
                            ? "bg-red-100 text-red-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>

                    <td>{item.location}</td>
                    <td>{item.date}</td>

                    <td>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                        {item.status || "open"}
                      </span>
                    </td>

                    <td className="flex gap-2">
                      <Link
                        to={`/items/${item._id}`}
                        className="btn btn-sm bg-indigo-600 text-white border-none"
                      >
                        View
                      </Link>

                      <Link
                        to={`/update-item/${item._id}`}
                        className="btn btn-sm bg-yellow-500 text-white border-none"
                      >
                        Update
                      </Link>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="btn btn-sm bg-red-500 text-white border-none"
                      >
                        Delete
                      </button>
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

export default MyItems;