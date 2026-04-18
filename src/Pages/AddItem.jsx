import React from "react";

const AddItem = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-3">Add New Item</h1>
        <p className="text-slate-600 mb-8">
          Use this form to report a lost item or register a found item with
          description, date, and location. :contentReference
        </p>

        <form className="space-y-5">
          <div>
            <label className="label font-semibold">Item Type</label>
            <select className="select select-bordered w-full">
              <option>Lost</option>
              <option>Found</option>
            </select>
          </div>

          <div>
            <label className="label font-semibold">Item Title</label>
            <input
              type="text"
              placeholder="Enter item title"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label font-semibold">Category</label>
            <input
              type="text"
              placeholder="e.g. Wallet, Phone, ID Card"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label font-semibold">Description</label>
            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Write item description"
              rows="4"
            ></textarea>
          </div>

          <div>
            <label className="label font-semibold">Location</label>
            <input
              type="text"
              placeholder="Where was it lost or found?"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label font-semibold">Date</label>
            <input type="date" className="input input-bordered w-full" />
          </div>

          <div>
            <label className="label font-semibold">Image URL</label>
            <input
              type="text"
              placeholder="Paste item image URL"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label font-semibold">Contact Information</label>
            <input
              type="text"
              placeholder="Phone number or email"
              className="input input-bordered w-full"
            />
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