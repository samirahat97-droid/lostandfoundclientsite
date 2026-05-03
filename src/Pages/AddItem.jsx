import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../Authprovider/Authprovider";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const AddItem = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAddItem = (e) => {
    e.preventDefault();

    const form = e.target;

    const newItem = {
      type: form.type.value,
      title: form.title.value,
      category: form.category.value,
      description: form.description.value,
      location: form.location.value,
      date: form.date.value,
      image: form.image.value,
      contactInfo: form.contactInfo.value,
      userName: user?.displayName || "Unknown User",
      userEmail: user?.email,
      status: "open",
    };

    fetch("http://localhost:8000/items", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newItem),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          form.reset();

          Swal.fire({
            title: "Success!",
            text: "Item added successfully",
            icon: "success",
            confirmButtonText: "View All Items",
          }).then(() => {
            navigate("/all-items");
          });
        }
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-3">
          Report Lost or Found Item
        </h1>

        <p className="text-slate-600 mb-8">
          Fill out the form below to report a lost item or register a found item.
        </p>

        <form onSubmit={handleAddItem} className="space-y-5">
          <div>
            <label className="label font-semibold">Item Type</label>
            <select name="type" className="select select-bordered w-full" required>
              <option value="">Select Item Type</option>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
          </div>

          <div>
            <label className="label font-semibold">Item Title</label>
            <input
              type="text"
              name="title"
              placeholder="Example: Black Wallet"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Category</label>
            <input
              type="text"
              name="category"
              placeholder="Example: Wallet, Phone, ID Card"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Description</label>
            <textarea
              name="description"
              className="textarea textarea-bordered w-full"
              placeholder="Describe the item clearly"
              rows="4"
              required
            ></textarea>
          </div>

          <div>
            <label className="label font-semibold">Location</label>
            <input
              type="text"
              name="location"
              placeholder="Where was it lost or found?"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Date</label>
            <input
              type="date"
              name="date"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="label font-semibold">Image URL</label>
            <input
              type="text"
              name="image"
              placeholder="Paste image URL"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label font-semibold">Contact Information</label>
            <input
              type="text"
              name="contactInfo"
              placeholder="Phone number or email"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label font-semibold">Posted By</label>
              <input
                type="text"
                value={user?.displayName || "Unknown User"}
                className="input input-bordered w-full bg-slate-100"
                readOnly
              />
            </div>

            <div>
              <label className="label font-semibold">Email</label>
              <input
                type="email"
                value={user?.email || ""}
                className="input input-bordered w-full bg-slate-100"
                readOnly
              />
            </div>
          </div>

          <button className="btn w-full bg-indigo-600 text-white border-none hover:bg-indigo-700">
            Submit Item
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddItem;