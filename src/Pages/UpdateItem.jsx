import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const UpdateItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();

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
        toast.error(error.message);
        setLoading(false);
      });
  }, [id]);

  const handleUpdateItem = (e) => {
    e.preventDefault();

    const form = e.target;

    const updatedItem = {
      type: form.type.value,
      title: form.title.value,
      category: form.category.value,
      description: form.description.value,
      location: form.location.value,
      date: form.date.value,
      image: form.image.value,
      contactInfo: form.contactInfo.value,
      status: form.status.value,
    };

    fetch(`http://localhost:8000/items/${id}`, {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedItem),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            title: "Updated!",
            text: "Item updated successfully",
            icon: "success",
          }).then(() => {
            navigate("/all-items");
          });
        } else {
          toast.info("No changes were made.");
        }
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <h2 className="text-2xl font-bold text-red-500">Item not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-3">
          Update Item
        </h1>

        <p className="text-slate-600 mb-8">
          Edit your lost or found item information.
        </p>

        <form onSubmit={handleUpdateItem} className="space-y-5">
          <div>
            <label className="label font-semibold">Item Type</label>
            <select
              name="type"
              defaultValue={item.type}
              className="select select-bordered w-full"
              required
            >
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
          </div>

          <div>
            <label className="label font-semibold">Item Title</label>
            <input
              type="text"
              name="title"
              defaultValue={item.title}
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Category</label>
            <input
              type="text"
              name="category"
              defaultValue={item.category}
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Description</label>
            <textarea
              name="description"
              defaultValue={item.description}
              className="textarea textarea-bordered w-full"
              rows="4"
              required
            ></textarea>
          </div>

          <div>
            <label className="label font-semibold">Location</label>
            <input
              type="text"
              name="location"
              defaultValue={item.location}
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Date</label>
            <input
              type="date"
              name="date"
              defaultValue={item.date}
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Image URL</label>
            <input
              type="text"
              name="image"
              defaultValue={item.image}
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label font-semibold">Contact Information</label>
            <input
              type="text"
              name="contactInfo"
              defaultValue={item.contactInfo}
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Status</label>
            <select
              name="status"
              defaultValue={item.status || "open"}
              className="select select-bordered w-full"
            >
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="returned">Returned</option>
            </select>
          </div>

          <button className="btn w-full bg-green-600 text-white border-none hover:bg-green-700">
            Update Item
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateItem;